import { useState } from 'react'

import AuthPage from './pages/AuthPage'
import RegisterPage from './pages/RegisterPage'
import MuseumPage from './pages/MuseumPage'
import ChangePasswordPage from './pages/ChangePasswordPage'

import type { CurrentUser } from './types/CurrentUser'

type Page =
    | 'login'
    | 'register'
    | 'museum'
    | 'change-password'

function App() {
    const [page, setPage] = useState<Page>('login')
    const [user, setUser] = useState<CurrentUser | null>(null)

    if (page === 'login') {
        return (
            <AuthPage
                onAuthenticated={(authenticatedUser) => {
                    setUser(authenticatedUser)
                    setPage('museum')
                }}
                onRegister={() => setPage('register')}
            />
        )
    }

    if (page === 'register') {
        return (
            <RegisterPage
                onRegistered={(registeredUser) => {
                    setUser(registeredUser)
                    setPage('museum')
                }}
                onBack={() => setPage('login')}
            />
        )
    }

    if (page === 'change-password') {
        return (
            <ChangePasswordPage
                onBack={() => setPage('museum')}
            />
        )
    }

    if (user === null) {
        return null
    }

    return (
        <MuseumPage
            user={user}
            onChangePassword={() =>
                setPage('change-password')
            }
        />
    )
}

export default App