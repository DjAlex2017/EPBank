import './QuickActions.css'

import {
    ArrowDownLeft,
    ArrowUpRight,
    ArrowLeftRight
} from 'lucide-react'


type QuickActionsProps = {
    onDeposit: () => void
    onWithdraw: () => void
}

function QuickActions({ onDeposit, onWithdraw}: QuickActionsProps) {
    return (
        <section className="quick-actions-section">
            <div className="section-heading">
                <h2>Quick actions</h2>
                <p>Manage your money with ease.</p>
            </div>

            <div className="quick-actions-grid">
               <button
                className="quick-action-card"
                type="button"
                onClick={onDeposit}
                >
                    <div className="quick-action-icon">
                        <ArrowDownLeft size={24} />
                    </div>
                    <span className="quick-action-title">Deposit</span>
                    <span className="quick-action-description">
                        Add money to your account
                    </span>
                </button>

                <button
                    className="quick-action-card"
                    type="button"
                    onClick={onWithdraw}
                >
                    <div className="quick-action-icon">
                        <ArrowUpRight size={24} />
                    </div>
                    <span className="quick-action-title">Withdraw</span>
                    <span className="quick-action-description">
                        Withdraw from your balance
                    </span>
                </button>

                <button className="quick-action-card" type="button" disabled>
                    <div className="quick-action-icon">
                        <ArrowLeftRight size={24} />
                    </div>
                    <span className="quick-action-title">Transfer</span>
                    <span className="quick-action-description">
                        Move money between accounts
                    </span>
                </button>
            </div>
        </section>
    )
}

export default QuickActions
