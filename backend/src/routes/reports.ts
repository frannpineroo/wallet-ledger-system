import { Router } from 'express'
import { prisma } from '../prisma/prisma'
import { asyncHandler } from '../lib/asyncHandler'

const router = Router()

router.get('/balance', asyncHandler(async (_req, res) => {
  const accounts = await prisma.account.findMany({
    include: { journalEntries: true },
  })

  const balance = accounts.map((account) => ({
    id: account.id,
    name: account.name,
    isBalanceSheet: account.isBalanceSheet,
    balance: account.journalEntries.reduce(
      (sum, entry) => sum + Number(entry.change),
      0,
    ),
  }))

  res.json(balance)
}))

export default router
