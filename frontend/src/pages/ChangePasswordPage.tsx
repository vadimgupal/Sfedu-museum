import { useState } from 'react'
import { updatePassword } from '../api/auth'

type Props = {
    onBack: () => void
}

function ChangePasswordPage({ onBack }: Props) {
    const [oldPassword, setOldPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [repeatPassword, setRepeatPassword] = useState('')

    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    async function handleUpdate() {
        setError('')
        setSuccess('')

        if (newPassword !== repeatPassword) {
            setError('New passwords do not match')
            return
        }

        const response = await updatePassword(
            oldPassword,
            newPassword
        )

        if (!response.ok) {
            setError(await response.text())
            return
        }

        setSuccess('Password has been successfully changed')

        setOldPassword('')
        setNewPassword('')
        setRepeatPassword('')
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h1>Change the password</h1>

                <input
                    type="password"
                    placeholder="Old password"
                    value={oldPassword}
                    onChange={event =>
                        setOldPassword(event.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="New password"
                    value={newPassword}
                    onChange={event =>
                        setNewPassword(event.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Repeat new password"
                    value={repeatPassword}
                    onChange={event =>
                        setRepeatPassword(event.target.value)
                    }
                />

                <button onClick={handleUpdate}>
                    Save
                </button>

                <button onClick={onBack}>
                    Back
                </button>

                {error && (
                    <p className="error">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="success">
                        {success}
                    </p>
                )}
            </div>
        </div>
    )
}

export default ChangePasswordPage