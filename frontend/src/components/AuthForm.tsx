import { useState } from 'react'

import {
    getCurrentUser,
    loginUser
} from '../api/auth'

import type { CurrentUser } from '../types/CurrentUser'

type Props = {
    onAuthenticated: (user: CurrentUser) => void
}

function AuthForm({ onAuthenticated }: Props) {
    const [login, setLogin] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    async function handleLogin() {
        setError('')

        if (login.trim() === '') {
            setError('Login cannot be empty.')
            return
        }

        if (password === '') {
            setError('Password cannot be empty.')
            return
        }

        const response = await loginUser(login, password)

        if (!response.ok) {
            setError('Incorrect login or password')
            return
        }

        const user = await getCurrentUser()

        if (user === null) {
            setError('Failed to retrieve user')
            return
        }

        onAuthenticated(user)
    }

    return (
        <>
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

            <button onClick={handleLogin}>
                Log in
            </button>

            {error && (
                <p className="error">{error}</p>
            )}
        </>
    )
}

export default AuthForm