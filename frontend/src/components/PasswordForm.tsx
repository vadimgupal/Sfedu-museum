import { useState } from 'react'
import { updatePassword } from '../api/auth'

type Props = {
    onClose: () => void
}

function PasswordForm({ onClose }: Props) {
    const [oldPassword, setOldPassword] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleUpdatePassword() {
        const response = await updatePassword(
            oldPassword,
            newPassword
        )

        if (response.ok) {
            setMessage('The password has been changed')
        } else {
            setMessage(await response.text())
        }
    }

    return (
        <div>
            <h2>Change the password</h2>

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

            <button onClick={handleUpdatePassword}>
                Save
            </button>

            <button onClick={onClose}>
                Close
            </button>

            {message && <p>{message}</p>}
        </div>
    )
}

export default PasswordForm