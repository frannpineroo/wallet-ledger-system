import { useState } from 'react'
import Accounts from './features/accounts/Accounts.tsx'
import Transactions from './features/transactions/Transactions.tsx'
import Balance from './features/reports/Balance'

type View = 'accounts' | 'transactions' | 'balance'

export default function App() {
  const [view, setView] = useState<View>('accounts')

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex gap-6">
        {(['accounts', 'transactions', 'balance'] as View[]).map(v => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`capitalize font-medium ${view === v ? 'text-blue-600' : 'text-gray-500 hover:text-gray-800'}`}
          >
            {v}
          </button>
        ))}
      </nav>
      <main className="max-w-4xl mx-auto p-6">
        {view === 'accounts' && <Accounts />}
        {view === 'transactions' && <Transactions />}
        {view === 'balance' && <Balance />}
      </main>
    </div>
  )
}