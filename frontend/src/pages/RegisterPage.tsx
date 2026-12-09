import { useState } from 'react'

import {
    getCurrentUser,
    registerUser
} from '../api/auth'

import type { CurrentUser } from '../types/CurrentUser'

type Props = {
    onRegistered: (user: CurrentUser) => void
    onBack: () => void
}

function RegisterPage({ onRegistered, onBack }: Props) {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')
    const [error, setError] = useState('')

    async function handleRegister() {
        setError('')

        if (login.trim() === '') {
            setError('Login does not empty')
            return
        }

        if(password.trim() === '') {
            setError('Password does not empty')
            return
        }

        if (password !== repeatPassword) {
            setError('Passwords do not match.')
            return
        }

        const response = await registerUser(login, password)

        if (!response.ok) {
            setError(await response.text())
            return
        }

        const user = await getCurrentUser()

        if (user === null) {
            setError('Failed to retrieve user data')
            return
        }

        onRegistered(user)
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>Registration</h1>

                <input
                    value={login}
                    onChange={event => setLogin(event.target.value)}
                    placeholder="Login"
                />

                <input
                    type="password"
                    value={password}
                    onChange={event => setPassword(event.target.value)}
                    placeholder="Password"
                />

                <input
                    type="password"
                    value={repeatPassword}
                    onChange={event => setRepeatPassword(event.target.value)}
                    placeholder="Repeat the password"
                />

                <button onClick={handleRegister}>
                    Register
                </button>

                <button onClick={onBack}>
                    Back
                </button>

                {error && <p className="error">{error}</p>}
            </div>
        </div>
    )
}

export default RegisterPage