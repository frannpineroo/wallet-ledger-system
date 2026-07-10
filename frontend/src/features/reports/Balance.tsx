import { useQuery } from '@tanstack/react-query'
import { api } from '../../lib/api'

interface BalanceRow {
  id: number
  name: string
  isBalanceSheet: boolean
  balance: number
}

export default function Balance() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['balance'],
    queryFn: () => api.get<BalanceRow[]>('/reports/balance').then(r => r.data)
  })

  const balanceSheet = data?.filter(r => r.isBalanceSheet)
  const pnl = data?.filter(r => !r.isBalanceSheet)

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Balance</h2>

      {isLoading && <p className="text-gray-400 text-sm">Cargando...</p>}
      {isError && <p className="text-red-500 text-sm">Error al cargar balance</p>}

      {data && (
        <>
          <Section title="Balance Sheet" rows={balanceSheet ?? []} />
          <Section title="P&L" rows={pnl ?? []} />
        </>
      )}
    </div>
  )
}

function Section({ title, rows }: { title: string; rows: BalanceRow[] }) {
  return (
    <div>
      <h3 className="font-medium text-gray-700 mb-2">{title}</h3>
      <table className="w-full text-sm border rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-left">
          <tr>
            <th className="px-4 py-2">Cuenta</th>
            <th className="px-4 py-2 text-right">Balance</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.id} className="border-t">
              <td className="px-4 py-2">{row.name}</td>
              <td className={`px-4 py-2 text-right font-mono ${row.balance >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                {row.balance >= 0 ? '+' : ''}{row.balance.toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}