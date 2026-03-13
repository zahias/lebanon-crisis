'use client'

import { useApp } from '@/context/AppContext'
import { t } from '@/lib/i18n'

export default function BottomBar() {
  const { lang } = useApp()

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 bg-[#1C1C1E] text-white"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      <div className="px-2 py-1 text-center">
        <p className="text-[10px] text-gray-400 mb-1">{t(lang, 'bar_title')}</p>
        <div className="flex justify-around items-center gap-1">
          <a
            href="tel:140"
            className="flex flex-col items-center gap-0.5 bg-red-700 hover:bg-red-600 active:bg-red-800 rounded-lg px-3 py-1.5 min-w-[60px] transition-colors"
          >
            <span className="text-base font-bold leading-none">140</span>
            <span className="text-[10px] text-red-200">{t(lang, 'bar_140')}</span>
          </a>
          <a
            href="tel:125"
            className="flex flex-col items-center gap-0.5 bg-orange-700 hover:bg-orange-600 active:bg-orange-800 rounded-lg px-3 py-1.5 min-w-[60px] transition-colors"
          >
            <span className="text-base font-bold leading-none">125</span>
            <span className="text-[10px] text-orange-200">{t(lang, 'bar_125')}</span>
          </a>
          <a
            href="tel:1787"
            className="flex flex-col items-center gap-0.5 bg-blue-700 hover:bg-blue-600 active:bg-blue-800 rounded-lg px-3 py-1.5 min-w-[60px] transition-colors"
          >
            <span className="text-base font-bold leading-none">1787</span>
            <span className="text-[10px] text-blue-200">{t(lang, 'bar_1787')}</span>
          </a>
          <a
            href="tel:+9611727727"
            className="flex flex-col items-center gap-0.5 bg-gray-700 hover:bg-gray-600 active:bg-gray-800 rounded-lg px-3 py-1.5 min-w-[60px] transition-colors"
          >
            <span className="text-[11px] font-bold leading-none">ICRC</span>
            <span className="text-[10px] text-gray-300">{t(lang, 'bar_icrc')}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
