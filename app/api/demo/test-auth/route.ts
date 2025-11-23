import { NextResponse } from 'next/server'
import { getCurrentUser, requireAuth } from '@/lib/auth'

export async function GET() {
    // 检查认证，未登录会返回 401
    const authError = await requireAuth()
    if (authError) {
        return authError
    }
    // 这个接口是公开的，不需要认证
    // 但我们可以选择性地获取用户信息（如果已登录）
    const user = await getCurrentUser()
    
    return NextResponse.json({ 
        message: 'Hello, world!',
        user: user ? { email: user.email, name: user.name } : null,
        authenticated: !!user
    })
}