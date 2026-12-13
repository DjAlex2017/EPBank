import './DashboardHeader.css'
import type { Customer } from '../../types/Customer'

type DashboardHeaderProps = {
    customer: Customer
    onLogout: () => Promise<void>
}

function DashboardHeader({
    customer,
    onLogout
}: DashboardHeaderProps) {

    return (
        <header className="dashboard-header">
            <div className="dashboard-logo">
                EP<span>Bank</span>
            </div>

            <nav className="dashboard-nav" aria-label="Dashboard navigation">
                <span className="nav-active">Overview</span>
                <span>Accounts</span>
                <span>Transactions</span>
            </nav>

            <div className="dashboard-user">
                <div className="user-avatar">
                    {customer.firstName.charAt(0).toUpperCase()}
                </div>

                <span className="user-name">
                    {customer.firstName}
                </span>

                <button
                    className="logout-button"
                    type="button"
                    onClick={() => void onLogout()}
                >
                    Log out
                </button>
            </div>
        </header>
    )
}

export default DashboardHeader
