
import { useEffect, useState } from 'react'
import Login from './components/Login'
import Dashboard from './components/dashboard/Dashboard'
import type { Customer } from './types/Customer'
import './App.css'

function App() {
    const [customer, setCustomer] = useState<Customer | null>(null)
    const [loading, setLoading] = useState(true)


useEffect(() => {
    const restoreSession = async () => {
        try {
            const response = await fetch(
                'http://localhost:8080/api/customers/me',
                {
                    credentials: 'include'
                }
            )

            if (!response.ok) {
                setCustomer(null)
                return
            }

            const data: Customer = await response.json()

            setCustomer(data)

            console.log('Session restored:', data)

        } catch (error) {
            console.error('Session restoration failed:', error)
            setCustomer(null)

        } finally {
            setLoading(false)
        }
    }

    void restoreSession()
}, [])


    const handleLogout = async () => {
        try {
            // Get CSRF token from Spring Boot
            const csrfResponse = await fetch(
                'http://localhost:8080/api/csrf',
                {
                    credentials: 'include'
                }
            )

            if (!csrfResponse.ok) {
                throw new Error('Failed to get CSRF token')
            }

            const csrf = await csrfResponse.json()

            // Send logout request
            const response = await fetch(
                'http://localhost:8080/api/logout',
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        [csrf.headerName]: csrf.token
                    }
                }
            )

            if (!response.ok) {
                console.error('Logout failed:', response.status)
                return
            }

            console.log('Logout successful')

            // Return to login screen
            setCustomer(null)

        } catch (error) {
            console.error('Error during logout:', error)
        }
    }

    if(loading){
      return<p>Restoring session...</p>
    }
return customer ? (
    <Dashboard customer={customer} onLogout={handleLogout} />
) : (
    <Login onLogin={setCustomer} />
)
}

export default App
