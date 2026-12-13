
import { useEffect, useRef, useState } from 'react'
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
    createdAt: string
}

function Dashboard({ customer, onLogout }: DashboardProps) {

const [accounts, setAccounts] = useState<Account[]>([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState('')

const [depositAccountId, setDepositAccountId] = useState<number | null>(null)
const [depositAmount, setDepositAmount] = useState('100')
const [depositLoading, setDepositLoading] = useState(false)
const [depositError, setDepositError] = useState('')
const depositPanelRef = useRef<HTMLElement | null>(null)

const [withdrawAccountId, setWithdrawAccountId] = useState<number | null>(null)
const [withdrawAmount, setWithdrawAmount] = useState('50')
const [withdrawLoading, setWithdrawLoading] = useState(false)
const [withdrawError, setWithdrawError] = useState('')
const withdrawPanelRef = useRef<HTMLElement | null>(null)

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

async function handleDeposit() {
    if (depositAccountId === null || depositLoading) return

    const amount = Number(depositAmount)

    if (!Number.isFinite(amount) || amount <= 0 ||
        !/^\d+(\.\d{1,2})?$/.test(depositAmount)) {
        setDepositError('Enter a valid amount with up to two decimal places.')
        return
    }

    setDepositLoading(true)
    setDepositError('')

    try {
        const csrfResponse = await fetch('http://localhost:8080/api/csrf', {
            credentials: 'include'
        })

        if (!csrfResponse.ok) {
            throw new Error('Could not retrieve CSRF token')
        }

        const csrf: {
            headerName: string
            token: string
        } = await csrfResponse.json()

        const response = await fetch(
            'http://localhost:8080/api/accounts/deposit',
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    [csrf.headerName]: csrf.token
                },
                body: JSON.stringify({
                    accountId: depositAccountId,
                    amount: depositAmount
                })
            }
        )

        if (!response.ok) {
            throw new Error(`Deposit failed (HTTP ${response.status})`)
        }

        const updatedAccount: Account = await response.json()

        setAccounts(previous =>
            previous.map(account =>
                account.id === updatedAccount.id
                    ? updatedAccount
                    : account
            )
        )

        setDepositAccountId(null)
        setDepositAmount('100')
    } catch (err) {
        setDepositError(
            err instanceof Error ? err.message : 'Deposit failed'
        )
    } finally {
        setDepositLoading(false)
    }
}

async function handleWithdraw() {
    if (withdrawAccountId === null || withdrawLoading) return

    const amount = Number(withdrawAmount)

    if (
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !/^\d+(\.\d{1,2})?$/.test(withdrawAmount)
    ) {
        setWithdrawError('Enter a valid amount with up to two decimal places.')
        return
    }

    const account = accounts.find(a => a.id === withdrawAccountId)

    if (!account || account.status !== 'ACTIVE') {
        setWithdrawError('Account is not available.')
        return
    }

    if (amount > Number(account.balance)) {
        setWithdrawError('Insufficient funds.')
        return
    }

    setWithdrawLoading(true)
    setWithdrawError('')

    try {
        const csrfResponse = await fetch('http://localhost:8080/api/csrf', {
            credentials: 'include'
        })

        if (!csrfResponse.ok) {
            throw new Error('Could not retrieve CSRF token')
        }

        const csrf: {
            headerName: string
            token: string
        } = await csrfResponse.json()

        const response = await fetch(
            'http://localhost:8080/api/accounts/withdraw',
            {
                method: 'POST',
                credentials: 'include',
                headers: {
                    'Content-Type': 'application/json',
                    [csrf.headerName]: csrf.token
                },
                body: JSON.stringify({
                    accountId: withdrawAccountId,
                    amount: withdrawAmount
                })
            }
        )

        if (!response.ok) {
            throw new Error(`Withdrawal failed (HTTP ${response.status})`)
        }

        const updatedAccount: Account = await response.json()

        setAccounts(previous =>
            previous.map(account =>
                account.id === updatedAccount.id
                    ? updatedAccount
                    : account
            )
        )

        setWithdrawAccountId(null)
        setWithdrawAmount('50')
    } catch (err) {
        setWithdrawError(
            err instanceof Error ? err.message : 'Withdrawal failed'
        )
    } finally {
        setWithdrawLoading(false)
    }
}

useEffect(() => {
    if (depositAccountId !== null) {
        depositPanelRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })
    }
}, [depositAccountId])

useEffect(() => {
    if (withdrawAccountId !== null) {
        withdrawPanelRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        })
    }
}, [withdrawAccountId])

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
    <div key={account.id}>
        <AccountCard
            accountType={account.accountType}
            balance={Number(account.balance)}
            accountNumber={account.accountNumber}
            status={account.status}
            createdAt={account.createdAt}
        />
    </div>
))}
    </div>
)}
                </section>
                 <QuickActions
    onDeposit={() => {
        const activeAccount = accounts.find(
            account => account.status === 'ACTIVE'
        )

        if (!activeAccount) {
            alert('You need an active account to make a deposit.')
            return
        }

        setDepositAccountId(activeAccount.id)
        setDepositAmount('100')
        setDepositError('')
    }}

    onWithdraw={() => {
    const activeAccount = accounts.find(
        account => account.status === 'ACTIVE'
    )

    if (!activeAccount) {
        alert('You need an active account to withdraw money.')
        return
    }

    setDepositAccountId(null)
    setWithdrawAccountId(activeAccount.id)
    setWithdrawAmount('50')
    setWithdrawError('')
}}
/>
                 {depositAccountId !== null && (
    <section className="deposit-panel" ref={depositPanelRef}>
        <h2>Deposit funds</h2>

        <p>
            Account ending in{' '}
            {accounts
                .find(account => account.id === depositAccountId)
                ?.accountNumber.slice(-4)}
        </p>

        <form
            onSubmit={event => {
                event.preventDefault()
                void handleDeposit()
            }}
        >
            <label htmlFor="deposit-amount">
                Amount (USD)
            </label>

            <input
                id="deposit-amount"
                type="number"
                min="0.01"
                step="0.01"
                value={depositAmount}
                onChange={event =>
                    setDepositAmount(event.target.value)
                }
                required
            />

            {depositError && (
                <p role="alert">{depositError}</p>
            )}

            <button type="submit" disabled={depositLoading}>
                {depositLoading ? 'Processing...' : 'Confirm deposit'}
            </button>

            <button
                type="button"
                disabled={depositLoading}
                onClick={() => setDepositAccountId(null)}
            >
                Cancel
            </button>
        </form>
    </section>
)}

{withdrawAccountId !== null && (
    <section className="deposit-panel" ref={withdrawPanelRef}>
        <h2>Withdraw funds</h2>

        <p>
            Account ending in{' '}
            {accounts
                .find(account => account.id === withdrawAccountId)
                ?.accountNumber.slice(-4)}
        </p>

        <form
            onSubmit={event => {
                event.preventDefault()
                void handleWithdraw()
            }}
        >
            <label htmlFor="withdraw-amount">
                Amount (USD)
            </label>

            <input
                id="withdraw-amount"
                type="number"
                min="0.01"
                step="0.01"
                value={withdrawAmount}
                onChange={event =>
                    setWithdrawAmount(event.target.value)
                }
                required
            />

            {withdrawError && (
                <p role="alert">{withdrawError}</p>
            )}

            <button type="submit" disabled={withdrawLoading}>
                {withdrawLoading ? 'Processing...' : 'Confirm withdrawal'}
            </button>

            <button
                type="button"
                disabled={withdrawLoading}
                onClick={() => setWithdrawAccountId(null)}
            >
                Cancel
            </button>
        </form>
    </section>
)}
                 <RecentTransactions />
            </main>
        </div>
    )
    
}

export default Dashboard

