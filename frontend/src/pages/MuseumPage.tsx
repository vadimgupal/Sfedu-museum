import type { CurrentUser } from '../types/CurrentUser'

type Props = {
    user: CurrentUser
    onChangePassword: () => void
}

function MuseumPage({user, onChangePassword}: Props) {
    return (
        <div className="museum-page">

            <header>
                <h1>Southern Federal University Museum</h1>

                <div>
                    <span>{user.login}</span>

                    <button onClick={onChangePassword}>
                        Change password
                    </button>

                    {user.role === 'ADMIN' && (
                        <button>
                            Administration
                        </button>
                    )}
                </div>
            </header>

            <main>
                <h2>Historical periods</h2>
            </main>

        </div>
    )
}

export default MuseumPage