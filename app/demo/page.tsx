import Link from 'next/link'

const page = () => {
    return (
        <div className='flex flex-col gap-4 p-4'>
            <Link href="/demo/auth">Auth</Link>
            <Link href="/demo/prisma">Prisma</Link>
            <Link href="/demo/shadcn">Shadcn</Link>
        </div>
    )
}

export default page