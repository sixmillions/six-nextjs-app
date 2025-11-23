'use client'

import { useState, useEffect } from 'react'

interface User {
    id: number
    name: string | null
    email: string
    createdAt: string
}

export default function PrismaDemoPage() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: ''
    })

    useEffect(() => {
        fetchUsers()
    }, [])

    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/demo/user')
            const data = await res.json()
            setUsers(data)
        } catch (error) {
            console.error('Failed to fetch users:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await fetch('/api/demo/user', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            })

            if (res.ok) {
                setFormData({ name: '', email: '', password: '' })
                fetchUsers()
            } else {
                console.error('Failed to create user')
            }
        } catch (error) {
            console.error('Failed to create user:', error)
        }
    }

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Prisma + Neon Demo (Client Side)</h1>

            <div className="mb-8 p-4 border rounded bg-gray-50 dark:bg-gray-900">
                <h2 className="text-xl font-semibold mb-2">Add User</h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    />
                    <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors">
                        Add User
                    </button>
                </form>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Users List</h2>
                {loading ? (
                    <p className="text-gray-500">Loading...</p>
                ) : users.length === 0 ? (
                    <p className="text-gray-500">No users found.</p>
                ) : (
                    <ul className="space-y-2">
                        {users.map((user) => (
                            <li key={user.id} className="p-3 border rounded shadow-sm dark:border-gray-700">
                                <div className="font-medium">{user.name || 'Unnamed'}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                                <div className="text-xs text-gray-400 mt-1">
                                    Joined: {new Date(user.createdAt).toLocaleDateString()}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
