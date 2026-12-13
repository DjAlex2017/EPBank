import './BalanceCard.css'

type BalanceCardProps = {
    balance: number
    accountCount: number
}

function BalanceCard({
    balance,
    accountCount
}: BalanceCardProps) {

    const formattedBalance = balance.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD'
    })

    return (
        <section className="balance-card">
            <div className="balance-card-header">
                <p>TOTAL BALANCE</p>
                <span>EPBank</span>
            </div>

            <h2>{formattedBalance}</h2>

            <p className="balance-description">
                Across {accountCount} {accountCount === 1 ? 'account' : 'accounts'}
            </p>
        </section>
    )
}

export default BalanceCard
