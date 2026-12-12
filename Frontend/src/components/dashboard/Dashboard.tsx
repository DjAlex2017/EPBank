
import { useEffect, useState } from 'react'
import type { Customer } from '../../types/Customer'
import DashboardHeader from './DashboardHeader'
import BalanceCard from './BalanceCard'
import AccountCard from './AccountCard'
import QuickActions from './QuickActions'
import RecentTransactions from './RecentTransactions'
import './Dashboard.css'

type DashboardProps = {
    customer: Customer
    onLogout: () => Promise<void>
}

type Account = {
    id: number
    accountNumber: string
    accountType: 'CHECKING' | 'SAVINGS'
    balance: number
    status: 'ACTIVE' | 'CLOSED'
}

function Dashboard({ customer, onLogout }: DashboardProps) {
    const [accounts, setAccounts] = useState<Account[]>([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

useEffect(() => {
    const controller = new AbortController()

    async function fetchAccounts() {
        try {
            const response = await fetch(
                'http://localhost:8080/api/accounts',
                {
                    credentials: 'include',
                    signal: controller.signal
                }
            )

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }

            const data: Account[] = await response.json()
            setAccounts(data)
        } catch (err) {
            if (!controller.signal.aborted) {
                setError('Failed to load accounts')
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false)
            }
        }
    }

    fetchAccounts()

    return () => controller.abort()
}, [])

const totalBalance = accounts.reduce(
    (total, account) =>
        total + (account.status === 'ACTIVE'
            ? Number(account.balance)
            : 0),
    0
)
    return (
        <div className="dashboard">
<DashboardHeader
    customer={customer}
    onLogout={onLogout}
/>

            <main className="dashboard-main">
                <section className="welcome-section">
                    <p className="section-label">
                        YOUR PERSONAL SAVINGS
                    </p>

                    <h1>Welcome back, {customer.firstName}.</h1>

                    <p className="welcome-description">
                        Your money, your goals, your future.
                        All in one place.
                    </p>
                </section>
{!loading && !error && (
    <BalanceCard
        balance={totalBalance}
        accountCount={accounts.length}
    />
)}

                <section className="accounts-section">
                    <div className="section-heading">
                        <h2>Your accounts</h2>
                    </div>

{loading ? (
    <p>Loading accounts...</p>
) : error ? (
    <p role="alert">{error}</p>
) : accounts.length === 0 ? (
    <p>You don't have any accounts yet.</p>
) : (
    <div className="accounts-grid">
        {accounts.map(account => (
            <AccountCard
                key={account.id}
                accountType={account.accountType}
                balance={Number(account.balance)}
                accountNumber={account.accountNumber}
                status={account.status}
            />
        ))}
    </div>
)}
                </section>
                 <QuickActions />
                 <RecentTransactions />
            </main>
        </div>
    )
    
}

export default Dashboard

