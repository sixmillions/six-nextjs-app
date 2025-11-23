import NextAuth, { NextAuthOptions } from "next-auth"
import GithubProvider from "next-auth/providers/github"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs"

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
                    // GitHub App 已授权访问邮箱，email 肯定返回
                    const userEmail = user.email || (profile as { email?: string })?.email;
                    
                    if (!userEmail) {
                        console.error("GitHub login failed: email is missing");
                        return false;
                    }
                    
                    // 获取用户信息
                    const githubProfile = profile as {
                        login?: string;
                        name?: string | null;
                        avatar_url?: string;
                    };
                    
                    const userName = user.name || githubProfile?.name || githubProfile?.login || "GitHub User";
                    const userImage = user.image || githubProfile?.avatar_url;
                    
                    // 查找或创建用户
                    const existingUser = await prisma.user.findUnique({
                        where: { email: userEmail }
                    });

                    if (!existingUser) {
                        // 创建新用户
                        await prisma.user.create({
                            data: {
                                email: userEmail,
                                name: userName,
                                image: userImage,
                                provider: "github",
                            }
                        });
                    } else {
                        // 更新现有用户信息
                        await prisma.user.update({
                            where: { email: userEmail },
                            data: {
                                name: userName || existingUser.name,
                                image: userImage || existingUser.image,
                                provider: "github",
                            }
                        });
                    }
                } catch (error) {
                    console.error("Error saving GitHub user:", error);
                    return false;
                }
            }
            return true;
        },
        async session({ session }) {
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