import type { CurrentUser } from '../types/CurrentUser'

export async function registerUser(login: string, password: string) {
    const body = new URLSearchParams()

    body.append('login', login)
    body.append('password', password)

    return fetch('/api/auth/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body,
        credentials: 'include'
    })
}

export async function loginUser(login: string, password: string) {
    const body = new URLSearchParams()

    body.append('login', login)
    body.append('password', password)

    return fetch('/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body,
        credentials: 'include'
    })
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
    try {
        const response = await fetch('/api/auth/me', {
            credentials: 'include'
        })

        if (!response.ok) {
            return null
        }

        return await response.json()
    } catch {
        return null
    }
}

export async function updatePassword(oldPassword: string, newPassword: string) {
    const body = new URLSearchParams()

    body.append('oldPassword', oldPassword)
    body.append('newPassword', newPassword)

    return fetch('/api/auth/update-password', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body,
        credentials: 'include'
    })
}

export async function logoutUser() {
    return fetch('/logout', {
        method: 'POST',
        credentials: 'include'
    })
}