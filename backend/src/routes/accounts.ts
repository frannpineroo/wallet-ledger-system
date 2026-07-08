import { Router } from 'express'
import { prisma } from '../prisma/prisma'
import { asyncHandler } from '../lib/asyncHandler'

const router = Router()

router.get('/', asyncHandler(async (_req, res) => {
  const accounts = await prisma.account.findMany()
  res.json(accounts)
}))

router.post('/', asyncHandler(async (req, res) => {
  const { name, isBalanceSheet } = req.body

  if (typeof name !== 'string' || name.trim() === '') {
    res.status(400).json({ error: 'El campo "name" es requerido' })
    return
  }

  if (isBalanceSheet !== undefined && typeof isBalanceSheet !== 'boolean') {
    res.status(400).json({ error: 'El campo "isBalanceSheet" debe ser un booleano' })
    return
  }

  const account = await prisma.account.create({
    data: {
      name: name.trim(),
      ...(isBalanceSheet !== undefined && { isBalanceSheet }),
    },
  })
  res.status(201).json(account)
}))

export default router
