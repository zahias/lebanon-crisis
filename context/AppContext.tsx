'use client'

import { createContext, useContext, useState, ReactNode } from 'react'
import type { Lang } from '@/lib/i18n'

interface AppContextType {
  lang: Lang
  setLang: (l: Lang) => void
  largeText: boolean
  toggleLargeText: () => void
  audioMode: boolean
  toggleAudio: () => void
}

const AppContext = createContext<AppContextType>({
  lang: 'ar',
  setLang: () => {},
  largeText: false,
  toggleLargeText: () => {},
  audioMode: false,
  toggleAudio: () => {},
})

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('ar')
  const [largeText, setLargeText] = useState(false)
  const [audioMode, setAudioMode] = useState(false)

  function setLang(l: Lang) {
    setLangState(l)
    document.documentElement.lang = l
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'
  }

  function toggleLargeText() {
    setLargeText((v) => {
      const next = !v
      if (next) document.body.classList.add('large-text')
      else document.body.classList.remove('large-text')
      return next
    })
  }

  function toggleAudio() {
    setAudioMode((v) => !v)
  }

  return (
    <AppContext.Provider value={{ lang, setLang, largeText, toggleLargeText, audioMode, toggleAudio }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
