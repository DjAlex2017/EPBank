import './RecentTransactions.css'

import {
    ArrowDownLeft,
    ArrowUpRight,
    ArrowLeftRight
} from 'lucide-react'

type TransactionType = 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER'

type Transaction = {
    id: number
    type: TransactionType
    description: string
    date: string
    amount: number
}

const transactions: Transaction[] = [
    {
        id: 1,
        type: 'DEPOSIT',
        description: 'Direct deposit',
        date: 'Nov 28, 2026',
        amount: 1250.00
    },
    {
        id: 2,
        type: 'WITHDRAWAL',
        description: 'ATM withdrawal',
        date: 'Nov 26, 2026',
        amount: 80.00
    },
    {
        id: 3,
        type: 'TRANSFER',
        description: 'Transfer to savings',
        date: 'Nov 24, 2026',
        amount: 200.00
    }
]

function RecentTransactions() {
    const formatCurrency = (amount: number) => {
        return amount.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD'
        })
    }

    const getTransactionIcon = (type: TransactionType) => {
        switch (type) {
            case 'DEPOSIT':
                return <ArrowDownLeft size={20} />
            case 'WITHDRAWAL':
                return <ArrowUpRight size={20} />
            case 'TRANSFER':
                return <ArrowLeftRight size={20} />
        }
    }

    return (
        <section className="transactions-section">
            <div className="section-heading">
                <h2>Recent transactions</h2>
                <p>Your latest account activity.</p>
            </div>

            <div className="transactions-table-wrapper">
                <table className="transactions-table">
                    <thead>
                        <tr>
                            <th>Transaction</th>
                            <th>Date</th>
                            <th>Type</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((transaction) => (
                            <tr key={transaction.id}>
                                <td>
                                    <div className="transaction-info">
                                        <div className={`transaction-icon ${transaction.type.toLowerCase()}`}>
                                            {getTransactionIcon(transaction.type)}
                                        </div>

                                        <span>{transaction.description}</span>
                                    </div>
                                </td>

                                <td>{transaction.date}</td>

                                <td>
                                    <span className="transaction-type">
                                        {transaction.type}
                                    </span>
                                </td>

                                <td className={
                                    transaction.type === 'DEPOSIT'
                                        ? 'transaction-amount positive'
                                        : 'transaction-amount'
                                }>
                                    {transaction.type === 'DEPOSIT' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default RecentTransactions

