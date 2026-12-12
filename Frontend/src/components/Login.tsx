import { useState } from 'react'
import type { Customer } from '../types/Customer'

type LoginProps = {
    onLogin: (customer: Customer) => void
}

function Login({ onLogin }: LoginProps){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
   const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()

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

            // Send login request with CSRF token
            const response = await fetch(
                'http://localhost:8080/api/customers/login',
                {
                    method: 'POST',
                    credentials: 'include',
                    headers: {
                        'Content-Type': 'application/json',
                        [csrf.headerName]: csrf.token
                    },
                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            )

            if (!response.ok) {
                console.error('Login failed:', response.status)
                return
            }

            const data: Customer = await response.json()

            onLogin(data)

            console.log('Login successful:', data)

        } catch (error) {
            console.error('Error during login:', error)
        }

        
    }
    


return (

        <div>
            <h2>Login</h2>

            <form onSubmit={handleSubmit}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                />

                <button type="submit">Login</button>
            </form>
        </div>
    )
}

export default Login