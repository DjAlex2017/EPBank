import {useState} from 'react';
import {Eye, EyeOff} from 'lucide-react'
import './AccountCard.css'



type AccountCardProps = {
    accountType: 'CHECKING' | 'SAVINGS'
    balance: number
    accountNumber: string
    status: 'ACTIVE' | 'CLOSED'
    createdAt: string
}

function AccountCard({
    accountType,
    balance,
    accountNumber,
    status,
    createdAt
}: AccountCardProps) {

    const [showAccountNumber, setShowAccountNumber] = useState(false)

    const formattedDate = new Date(createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })

    const formattedBalance = balance.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
    })

    return (
        <article className="account-card">
            <div className="account-card-header">
                <span className="account-type">
                    {accountType === 'CHECKING' ? 'Checking' : 'Savings'}
                </span>

                <span className={`account-status ${status.toLowerCase()}`}>
                    {status}
                </span>
                </div>

            <div className="account-number-row">
              

                <span className="account-number">
                    {showAccountNumber
                       ? accountNumber
                       : `•••• ${accountNumber.slice(-4)}`}
                </span>

                <button
                    type="button"
                    className="account-number-toggle"
                    onClick={() => setShowAccountNumber(!showAccountNumber)}
                    aria-label={showAccountNumber ? 'Hide account number' : 'Show account number'}

                >
                    {showAccountNumber ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>

            <h3 className="account-balance">
                {formattedBalance}
            </h3>

            <p className="account-balance-label">
                Available balance
            </p>

            <div className="account-date-row">
                <span className="account-date-label">
                    Date Opened 
                </span>

                <span className="account-date">
                     {formattedDate}
                </span>
            </div>

        </article>
    )
}

export default AccountCard
