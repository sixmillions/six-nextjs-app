"use client";

import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Loader2, LogOut } from "lucide-react";
import React from "react";

export default function AuthPage() {
  return (
    <SessionProvider>
      <AuthCard />
    </SessionProvider>
  );
}

function AuthCard() {
  const { data: session, status } = useSession();
  const isLoading = status === "loading";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 p-4 transition-colors duration-300">
      <div className="w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-800">
        {/* Header */}
        <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-8 text-center">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
            {session ? "Welcome Back" : "Auth Demo"}
          </h1>
          <p className="text-indigo-100 text-sm font-medium">
            {session ? "You are successfully logged in" : "NextAuth.js Authentication"}
          </p>
        </div>

        {/* Content */}
        <div className="p-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
              <p className="text-gray-500 text-sm">Loading session...</p>
            </div>
          ) : session ? (
            <div className="flex flex-col items-center space-y-6">
              <div className="relative">
                <div className="h-24 w-24 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-pink-500">
                  <div className="h-full w-full rounded-full overflow-hidden bg-white relative">
                    {session.user?.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-gray-100 text-2xl font-bold text-gray-400">
                        {session.user?.name?.[0] || "U"}
                      </div>
                    )}
                  </div>
                </div>
                <div className="absolute bottom-0 right-0 h-6 w-6 bg-green-500 border-4 border-white dark:border-gray-900 rounded-full"></div>
              </div>

              <div className="text-center space-y-1">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  {session.user?.name || "User"}
                </h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  {session.user?.email}
                </p>
              </div>

              <div className="w-full pt-4">
                <Button
                  onClick={() => signOut()}
                  variant="outline"
                  className="w-full h-11 border-gray-200 dark:border-gray-700 hover:bg-red-50 hover:text-red-600 hover:border-red-200 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-900/50 transition-all duration-200"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <p className="text-gray-600 dark:text-gray-400">
                  Sign in to access the demo dashboard and view your profile.
                </p>
              </div>

              <Button
                onClick={() => signIn("github")}
                className="w-full h-12 bg-[#24292F] hover:bg-[#24292F]/90 text-white font-medium text-base shadow-lg hover:shadow-xl transition-all duration-200"
              >
                <GithubIcon className="mr-2 h-5 w-5" />
                Continue with GitHub
              </Button>

              <p className="text-xs text-center text-gray-400 mt-6">
                By clicking continue, you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
