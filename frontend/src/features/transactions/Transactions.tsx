import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { api } from '../../lib/api'

interface Account { id: number; name: string }
interface Entry { accountId: number; change: string }

export default function Transactions() {
  const queryClient = useQueryClient()
  const [description, setDescription] = useState('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [entries, setEntries] = useState<Entry[]>([
    { accountId: 0, change: '' },
    { accountId: 0, change: '' }
  ])

  const { data: accounts } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.get<Account[]>('/accounts').then(r => r.data)
  })

  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions'],
    queryFn: () => api.get('/transactions').then(r => r.data)
  })

  const createTransaction = useMutation({
    mutationFn: (data: any) => api.post('/transactions', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['transactions'] })
      setDescription('')
      setEntries([{ accountId: 0, change: '' }, { accountId: 0, change: '' }])
    }
  })

  const updateEntry = (index: number, field: keyof Entry, value: string) => {
    setEntries(prev => prev.map((e, i) =>
      i === index ? { ...e, [field]: value } : e
    ))
  }

  const handleSubmit = () => {
    if (!description.trim()) return
    createTransaction.mutate({
      description,
      date,
      entries: entries.map(e => ({
        accountId: Number(e.accountId),
        change: Number(e.change)
      }))
    })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Transactions</h2>

      {/* Formulario */}
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <h3 className="font-medium text-gray-700">Nueva transacción</h3>
        <input
          type="text"
          placeholder="Descripción"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
        />
        <input
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="border rounded px-3 py-2 text-sm"
        />

        <div className="space-y-2">
          <p className="text-sm text-gray-500">Journal Entries (la suma debe ser 0)</p>
          {entries.map((entry, i) => (
            <div key={i} className="flex gap-2">
              <select
                value={entry.accountId}
                onChange={e => updateEntry(i, 'accountId', e.target.value)}
                className="flex-1 border rounded px-3 py-2 text-sm"
              >
                <option value={0}>Seleccionar cuenta</option>
                {accounts?.map(a => (
                  <option key={a.id} value={a.id}>{a.name}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Monto"
                value={entry.change}
                onChange={e => updateEntry(i, 'change', e.target.value)}
                className="w-32 border rounded px-3 py-2 text-sm"
              />
            </div>
          ))}
          <button
            onClick={() => setEntries(prev => [...prev, { accountId: 0, change: '' }])}
            className="text-sm text-blue-600 hover:underline"
          >
            + Agregar entry
          </button>
        </div>

        {createTransaction.isError && (
          <p className="text-red-500 text-sm">
            {(createTransaction.error as any)?.response?.data?.error}
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={createTransaction.isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {createTransaction.isPending ? 'Guardando...' : 'Registrar transacción'}
        </button>
      </div>

      {/* Lista */}
      {isLoading && <p className="text-gray-400 text-sm">Cargando...</p>}
      {transactions?.map((txn: any) => (
        <div key={txn.id} className="bg-white border rounded-lg p-4 space-y-2">
          <div className="flex justify-between">
            <span className="font-medium">{txn.description}</span>
            <span className="text-sm text-gray-400">{txn.date?.split('T')[0]}</span>
          </div>
          {txn.journalEntries.map((entry: any) => (
            <div key={entry.id} className="flex justify-between text-sm text-gray-600 pl-4">
              <span>{entry.account.name}</span>
              <span className={Number(entry.change) >= 0 ? 'text-green-600' : 'text-red-500'}>
                {Number(entry.change) >= 0 ? '+' : ''}{entry.change}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}