import { prisma } from '@/lib/prisma'
import { addUser } from './actions'

export default async function PrismaDemoPage() {
    const users = await prisma.user.findMany({
        orderBy: { id: 'desc' }
    })

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Prisma + Neon Demo</h1>

            <div className="mb-8 p-4 border rounded bg-gray-50 dark:bg-gray-900">
                <h2 className="text-xl font-semibold mb-2">Add User</h2>
                <form action={addUser} className="flex flex-col gap-4">
                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                        className="p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    />
                    <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors">
                        Add User
                    </button>
                </form>
            </div>

            <div>
                <h2 className="text-xl font-semibold mb-2">Users List</h2>
                {users.length === 0 ? (
                    <p className="text-gray-500">No users found.</p>
                ) : (
                    <ul className="space-y-2">
                        {users.map((user) => (
                            <li key={user.id} className="p-3 border rounded shadow-sm dark:border-gray-700">
                                <div className="font-medium">{user.name || 'Unnamed'}</div>
                                <div className="text-sm text-gray-500">{user.email}</div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}
