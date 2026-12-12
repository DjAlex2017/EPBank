
type AccountCardProps = {
    accountType: 'CHECKING' | 'SAVINGS'
    balance: number
    accountNumber: string
    status: 'ACTIVE' | 'CLOSED'
}

function AccountCard({
    accountType,
    balance,
    accountNumber,
    status
}: AccountCardProps) {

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

            <p className="account-number">
                •••• {accountNumber.slice(-4)}
            </p>

            <h3 className="account-balance">
                {formattedBalance}
            </h3>

            <p className="account-balance-label">
                Available balance
            </p>
        </article>
    )
}

export default AccountCard
