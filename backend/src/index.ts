import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import accountsRouter from './routes/accounts'
import transactionsRouter from './routes/transactions'
import reportsRouter from './routes/reports'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.use('/accounts', accountsRouter)
app.use('/transactions', transactionsRouter)
app.use('/reports', reportsRouter)

app.listen(8000, () => {
  console.log('Backend corriendo en http://localhost:8000')
})