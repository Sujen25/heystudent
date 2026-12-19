import type { Metadata } from 'next'
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from '@clerk/nextjs'
import { Geist, Geist_Mono } from 'next/font/google'
import { Suspense } from 'react'
import './globals.css'
import { Button } from '@/components/ui/button'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'HeyStudent — Student Directory',
  description: 'Add, view, and manage student records in one simple directory.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <ClerkProvider>
          <header className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-6 md:px-10">
            <div className="flex items-center gap-2 font-semibold">
              <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                S
              </div>
              HeyStudent
            </div>
            <div className="flex items-center gap-3">
            <Suspense>
              <Show when="signed-out">
                <SignInButton>
                  <Button variant="ghost" size="sm">Sign in</Button>
                </SignInButton>
                <SignUpButton>
                  <Button size="sm">Sign up</Button>
                </SignUpButton>
              </Show>
              <Show when="signed-in">
                <UserButton />
              </Show>
            </Suspense>
            </div>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  )
}