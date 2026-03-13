'use client'

import { AppProvider } from '@/context/AppContext'
import TodayStrip from '@/components/TodayStrip'
import BottomBar from '@/components/BottomBar'
import { ReactNode, useEffect } from 'react'

export default function ClientRoot({ children }: { children: ReactNode }) {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {})
    }
  }, [])

  return (
    <AppProvider>
      <TodayStrip />
      <main className="min-h-screen pb-24">
        {children}
      </main>
      <BottomBar />
    </AppProvider>
  )
}
