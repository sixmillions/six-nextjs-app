'use server'
import { prisma } from '@/lib/prisma'
import { revalidatePath } from 'next/cache'

export async function addUser(formData: FormData) {
    const name = formData.get('name') as string
    const email = formData.get('email') as string

    if (!email) return

    try {
        await prisma.user.create({
            data: {
                name,
                email,
            },
        })
        revalidatePath('/demo/prisma')
    } catch (error) {
        console.error('Failed to create user:', error)
    }
}
