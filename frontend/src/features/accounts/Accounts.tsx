import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { api } from '../../lib/api'

interface Account {
  id: number
  name: string
  isBalanceSheet: boolean
}

export default function Accounts() {
  const queryClient = useQueryClient()
  const [name, setName] = useState('')
  const [isBalanceSheet, setIsBalanceSheet] = useState(true)

  const { data: accounts, isLoading, isError } = useQuery({
    queryKey: ['accounts'],
    queryFn: () => api.get<Account[]>('/accounts').then(r => r.data)
  })

  const createAccount = useMutation({
    mutationFn: (data: { name: string; isBalanceSheet: boolean }) =>
      api.post('/accounts', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['accounts'] })
      setName('')
    }
  })

  const handleSubmit = () => {
    if (!name.trim()) return
    createAccount.mutate({ name, isBalanceSheet })
  }

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Accounts</h2>

      {/* Formulario */}
      <div className="bg-white border rounded-lg p-4 space-y-3">
        <h3 className="font-medium text-gray-700">Nueva cuenta</h3>
        <input
          type="text"
          placeholder="Nombre de la cuenta"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full border rounded px-3 py-2 text-sm"
        />
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={isBalanceSheet}
            onChange={e => setIsBalanceSheet(e.target.checked)}
          />
          Balance Sheet (desmarcar para P&L)
        </label>
        <button
          onClick={handleSubmit}
          disabled={createAccount.isPending}
          className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 disabled:opacity-50"
        >
          {createAccount.isPending ? 'Guardando...' : 'Crear cuenta'}
        </button>
      </div>

      {/* Lista */}
      {isLoading && <p className="text-gray-400 text-sm">Cargando...</p>}
      {isError && <p className="text-red-500 text-sm">Error al cargar cuentas</p>}
      {accounts && (
        <table className="w-full text-sm border rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-4 py-2">Nombre</th>
              <th className="px-4 py-2">Tipo</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map(account => (
              <tr key={account.id} className="border-t">
                <td className="px-4 py-2">{account.name}</td>
                <td className="px-4 py-2 text-gray-500">
                  {account.isBalanceSheet ? 'Balance Sheet' : 'P&L'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}