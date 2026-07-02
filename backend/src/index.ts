import express from 'express'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

const app = express()
app.use(express.json())

app.get('/health', async (req, res) => {
  await prisma.$connect()
  res.json({ status: 'ok' })
})

app.listen(8000, () => {
  console.log('Backend corriendo en http://localhost:8000')
})