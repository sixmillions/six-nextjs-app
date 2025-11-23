import NextAuth, { NextAuthOptions } from "next-auth"
import GithubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs"

interface GitHubProfile {
    login?: string;
    name?: string;
    avatar_url?: string;
}

export const authOptions: NextAuthOptions = {
    providers: [
        GithubProvider({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
        }),
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null
                }

                const user = await prisma.user.findUnique({
                    where: { email: credentials.email }
                })

                if (!user || !user.password) {
                    return null
                }

                const isPasswordValid = await bcrypt.compare(credentials.password, user.password)

                if (!isPasswordValid) {
                    return null
                }

                return {
                    id: user.id.toString(),
                    email: user.email,
                    name: user.name,
                    image: user.image,
                }
            }
        })
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            // 如果是 GitHub 登录，保存用户到数据库
            if (account?.provider === "github") {
                try {
                    const githubProfile = profile as GitHubProfile | undefined;
                    const existingUser = await prisma.user.findUnique({
                        where: { email: user.email || "" }
                    })

                    if (!existingUser) {
                        // 创建新用户
                        await prisma.user.create({
                            data: {
                                email: user.email || "",
                                name: user.name || githubProfile?.name || githubProfile?.login,
                                image: user.image || githubProfile?.avatar_url,
                                provider: "github",
                            }
                        })
                    } else {
                        // 更新现有用户信息
                        await prisma.user.update({
                            where: { email: user.email || "" },
                            data: {
                                name: user.name || githubProfile?.name || githubProfile?.login || existingUser.name,
                                image: user.image || githubProfile?.avatar_url || existingUser.image,
                                provider: "github",
                            }
                        })
                    }
                } catch (error) {
                    console.error("Error saving GitHub user:", error)
                    return false
                }
            }
            return true
        },
        async session({ session, token }) {
            if (session.user?.email) {
                const dbUser = await prisma.user.findUnique({
                    where: { email: session.user.email }
                })
                if (dbUser) {
                    (session.user as typeof session.user & { id: string }).id = dbUser.id.toString()
                }
            }
            return session
        }
    }
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }