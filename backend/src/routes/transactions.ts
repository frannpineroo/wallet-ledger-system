import { Router } from 'express'
import { prisma } from '../prisma/prisma'
import { asyncHandler } from '../lib/asyncHandler'

const router = Router()

interface JournalEntryInput {
  accountId: unknown
  change: unknown
}

function parseTransactionInput(body: unknown):
  | { ok: true; description: string; date: Date; entries: { accountId: number; change: number }[] }
  | { ok: false; error: string } {
  if (!body || typeof body !== 'object') {
    return { ok: false, error: 'El body de la solicitud es inválido' }
  }

  const { description, date, entries } = body as Record<string, unknown>

  if (typeof description !== 'string' || description.trim() === '') {
    return { ok: false, error: 'El campo "description" es requerido' }
  }

  if (typeof date !== 'string' || Number.isNaN(new Date(date).getTime())) {
    return { ok: false, error: 'El campo "date" debe ser una fecha válida' }
  }

  if (!Array.isArray(entries) || entries.length < 2) {
    return { ok: false, error: 'El campo "entries" debe ser un array con al menos 2 elementos' }
  }

  const parsedEntries: { accountId: number; change: number }[] = []

  for (const entry of entries as JournalEntryInput[]) {
    if (!entry || typeof entry !== 'object') {
      return { ok: false, error: 'Cada entry debe ser un objeto con accountId y change' }
    }

    const accountId = Number(entry.accountId)
    const change = Number(entry.change)

    if (!Number.isInteger(accountId) || accountId <= 0) {
      return { ok: false, error: 'Cada entry debe tener un accountId entero positivo' }
    }

    if (Number.isNaN(change)) {
      return { ok: false, error: 'Cada entry debe tener un change numérico' }
    }

    parsedEntries.push({ accountId, change })
  }

  return {
    ok: true,
    description: description.trim(),
    date: new Date(date),
    entries: parsedEntries,
  }
}

function isBalanced(entries: { change: number }[]): boolean {
  const total = entries.reduce((sum, entry) => sum + entry.change, 0)
  return Math.round(total * 100) / 100 === 0
}

router.get('/', asyncHandler(async (_req, res) => {
  const transactions = await prisma.transaction.findMany({
    include: { journalEntries: { include: { account: true } } },
  })
  res.json(transactions)
}))

router.post('/', asyncHandler(async (req, res) => {
  const parsed = parseTransactionInput(req.body)
  if (!parsed.ok) {
    res.status(400).json({ error: parsed.error })
    return
  }

  const { description, date, entries } = parsed

  if (!isBalanced(entries)) {
    const total = entries.reduce((sum, entry) => sum + entry.change, 0)
    res.status(400).json({ error: `La transacción no está balanceada. Suma: ${total}` })
    return
  }

  const transaction = await prisma.transaction.create({
    data: {
      description,
      date,
      journalEntries: {
        create: entries.map((entry) => ({
          accountId: entry.accountId,
          change: entry.change,
          date,
        })),
      },
    },
    include: { journalEntries: true },
  })

  res.status(201).json(transaction)
}))

export default router
