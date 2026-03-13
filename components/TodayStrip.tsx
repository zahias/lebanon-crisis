'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/i18n'
import { todayUpdate } from '@/lib/today'

export default function TodayStrip() {
  const { lang } = useApp()
  return (
    <div className="bg-amber-500 text-amber-950 px-4 py-2 text-center text-sm font-semibold leading-snug">
      <span className="font-bold">{t(lang, 'today_label')}: </span>
      {lang === 'ar' ? todayUpdate.ar : todayUpdate.en}
    </div>
  )
}
