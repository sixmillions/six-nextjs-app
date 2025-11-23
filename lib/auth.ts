import { getServerSession } from "next-auth"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { NextResponse } from "next/server"

/**
 * 获取当前服务器端的会话
 * 用于在 API 路由中检查用户是否已登录
 */
export async function getCurrentSession() {
    return await getServerSession(authOptions)
}

/**
 * 检查用户是否已认证
 * 如果未认证，返回 401 响应
 * 如果已认证，返回 null（表示可以继续处理请求）
 */
export async function requireAuth() {
    const session = await getCurrentSession()
    
    if (!session) {
        return NextResponse.json(
            { error: "未授权，请先登录" },
            { status: 401 }
        )
    }
    
    return null
}

/**
 * 获取当前用户信息
 * 如果未认证，返回 null
 */
export async function getCurrentUser() {
    const session = await getCurrentSession()
    return session?.user || null
}

