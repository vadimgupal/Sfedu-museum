import { useEffect, useState } from 'react'

import AuthPage from './pages/AuthPage'
import RegisterPage from './pages/RegisterPage'
import MuseumPage from './pages/MuseumPage'
import ChangePasswordPage from './pages/ChangePasswordPage'

import type {CurrentUser} from './types/CurrentUser'

import { getCurrentUser, logoutUser } from './api/auth'


type Page =
    | 'login'
    | 'register'
    | 'museum'
    | 'change-password'

function App() {
    const [page, setPage] = useState<Page>('login')
    const [user, setUser] = useState<CurrentUser | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function restoreSession() {
            try {
                const currentUser = await getCurrentUser()

                if (currentUser !== null) {
                    setUser(currentUser)
                    setPage('museum')
                }
            } catch {
                setUser(null)
                setPage('login')
            } finally {
                setLoading(false)
            }
        }

        restoreSession()
    }, [])

    if (loading) {
        return <div>Loading...</div>
    }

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
            onLogout={async () => {
                await logoutUser()

                setUser(null)
                setPage('login')
            }}
        />
    )
}

export default App