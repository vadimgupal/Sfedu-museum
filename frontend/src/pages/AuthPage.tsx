import AuthForm from '../components/AuthForm'
import type { CurrentUser } from '../types/CurrentUser'

type Props = {
    onAuthenticated: (user: CurrentUser) => void
    onRegister: () => void
}

function AuthPage({ onAuthenticated, onRegister }: Props) {
    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>Southern Federal University Museum</h1>
                <h2>Authorization</h2>

                <AuthForm
                    onAuthenticated={onAuthenticated}
                />

                <button onClick={onRegister}>
                    Register
                </button>
            </div>
        </div>
    )
}

export default AuthPage