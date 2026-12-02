
"use client"

import { SessionProvider } from 'next-auth/react'
import React from 'react'
SessionProvider
export default function MyProvider({children}: {children: React.ReactNode}) {
  return (
    <div>
      <SessionProvider>
        {children}
      </SessionProvider>
    </div>
  )
}
