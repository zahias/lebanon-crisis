'use client'

import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { t } from '@/lib/i18n'
import { districts } from '@/lib/districts'
import { sequences } from '@/lib/sequences'
import type { District } from '@/lib/districts'
import type { Step } from '@/lib/sequences'

type Screen = 'q1' | 'q2' | 'q3' | 'district' | 'steps' | 'emergency'

export default function Home() {
  const { lang, setLang, largeText, toggleLargeText, audioMode, toggleAudio } = useApp()
  const [screen, setScreen] = useState<Screen>('q1')
  const [q2Answer, setQ2Answer] = useState<boolean | null>(null)
  const [q3Answer, setQ3Answer] = useState<boolean | null>(null)
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null)

  const sequenceId =
    q2Answer !== null && q3Answer !== null
      ? `${q2Answer ? 'shelter' : 'no_shelter'}_${q3Answer ? 'medical' : 'no_medical'}`
      : null

  const currentSequence = sequenceId
    ? sequences.find((s) => s.id === sequenceId) ?? null
    : null

  function startOver() {
    setScreen('q1')
    setQ2Answer(null)
    setQ3Answer(null)
    setSelectedDistrict(null)
  }

  function speakText(text: string) {
    if (!audioMode || typeof window === 'undefined') return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang === 'ar' ? 'ar-LB' : 'en-US'
    window.speechSynthesis.speak(utterance)
  }

  function buildWhatsAppUrl(text: string) {
    return `https://wa.me/?text=${encodeURIComponent(text)}`
  }

  const ProgressDots = ({ current }: { current: number }) => (
    <div className="flex gap-1 justify-center mb-4">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={`h-1.5 rounded-full flex-1 max-w-[60px] transition-colors ${
            i <= current ? 'bg-[#15803D]' : 'bg-gray-200'
          }`}
        />
      ))}
    </div>
  )

  const Header = () => (
    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
      <button
        onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
        className="text-sm font-bold text-[#BF0A30] border border-[#BF0A30] rounded-full px-3 py-1 hover:bg-red-50 transition-colors"
      >
        {t(lang, 'switch_lang')}
      </button>
      <div className="flex items-center gap-2">
        <button
          onClick={toggleLargeText}
          className={`text-xs rounded-full px-3 py-1 border transition-colors ${
            largeText
              ? 'bg-[#1C1C1E] text-white border-[#1C1C1E]'
              : 'border-gray-300 text-gray-600 hover:border-gray-500'
          }`}
        >
          {t(lang, 'large_text')}
        </button>
        <button
          onClick={toggleAudio}
          className={`text-xs rounded-full px-3 py-1 border transition-colors ${
            audioMode
              ? 'bg-amber-500 text-white border-amber-500'
              : 'border-gray-300 text-gray-600 hover:border-gray-500'
          }`}
        >
          {t(lang, 'read_aloud')}
        </button>
      </div>
    </div>
  )

  if (screen === 'emergency') {
    return (
      <div className="min-h-screen flex flex-col bg-[#BF0A30]">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 gap-8">
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-white leading-tight">
              {t(lang, 'emergency_title')}
            </h1>
            <p className="text-red-200 mt-2 text-base">{t(lang, 'emergency_subtitle')}</p>
          </div>
          <div className="flex flex-col gap-4 w-full max-w-sm">
            <a href="tel:125" className="flex flex-col items-center justify-center bg-white text-[#BF0A30] rounded-2xl p-6 shadow-lg active:scale-95 transition-transform">
              <span className="text-5xl font-extrabold leading-none">125</span>
              <span className="text-lg font-bold mt-1">{t(lang, 'civil_defense')}</span>
            </a>
            <a href="tel:140" className="flex flex-col items-center justify-center bg-red-800 text-white rounded-2xl p-6 shadow-lg border-2 border-red-300 active:scale-95 transition-transform">
              <span className="text-5xl font-extrabold leading-none">140</span>
              <span className="text-lg font-bold mt-1">{t(lang, 'lrc_ambulance')}</span>
            </a>
          </div>
          <button onClick={startOver} className="mt-4 text-red-200 underline underline-offset-4 text-base">
            {t(lang, 'safe_now')}
          </button>
        </div>
      </div>
    )
  }

  if (screen === 'q1') {
    return (
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-col px-6 pt-8 pb-6 gap-8 max-w-lg mx-auto w-full">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-[#1C1C1E] leading-tight">{t(lang, 'site_title')}</h1>
            <p className="text-gray-500 text-sm mt-1">{t(lang, 'site_subtitle')}</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-center">
            <p className="text-green-800 font-bold text-lg">{t(lang, 'not_alone')}</p>
            <p className="text-green-700 text-sm mt-1 leading-relaxed">{t(lang, 'help_guide')}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 text-center mb-2">{'1 ' + t(lang, 'question_of')}</p>
            <ProgressDots current={1} />
            <h2 className="text-xl font-bold text-center mb-6 leading-snug cursor-pointer" onClick={() => speakText(t(lang, 'q1_question'))}>
              {t(lang, 'q1_question')}
            </h2>
            <div className="flex flex-col gap-3">
              <button onClick={() => setScreen('q2')} className="w-full bg-[#15803D] text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-green-700">
                {t(lang, 'q1_yes')}
              </button>
              <button onClick={() => setScreen('emergency')} className="w-full bg-[#BF0A30] text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-red-700">
                {t(lang, 'q1_no')}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'q2') {
    return (
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-col px-6 pt-6 pb-6 gap-6 max-w-lg mx-auto w-full">
          <button onClick={() => setScreen('q1')} className="self-start text-sm text-gray-500 hover:text-gray-800 transition-colors">
            {'← ' + t(lang, 'back')}
          </button>
          <div>
            <p className="text-xs text-gray-400 text-center mb-2">{'2 ' + t(lang, 'question_of')}</p>
            <ProgressDots current={2} />
            <h2 className="text-xl font-bold text-center mb-6 leading-snug cursor-pointer" onClick={() => speakText(t(lang, 'q2_question'))}>
              {t(lang, 'q2_question')}
            </h2>
            <div className="flex flex-col gap-3">
              <button onClick={() => { setQ2Answer(true); setScreen('q3') }} className="w-full bg-[#15803D] text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-green-700">
                {t(lang, 'q2_yes')}
              </button>
              <button onClick={() => { setQ2Answer(false); setScreen('q3') }} className="w-full bg-orange-600 text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-orange-700">
                {t(lang, 'q2_no')}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'q3') {
    return (
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-col px-6 pt-6 pb-6 gap-6 max-w-lg mx-auto w-full">
          <button onClick={() => setScreen('q2')} className="self-start text-sm text-gray-500 hover:text-gray-800 transition-colors">
            {'← ' + t(lang, 'back')}
          </button>
          <div>
            <p className="text-xs text-gray-400 text-center mb-2">{'3 ' + t(lang, 'question_of')}</p>
            <ProgressDots current={3} />
            <h2 className="text-xl font-bold text-center mb-6 leading-snug cursor-pointer" onClick={() => speakText(t(lang, 'q3_question'))}>
              {t(lang, 'q3_question')}
            </h2>
            <div className="flex flex-col gap-3">
              <button onClick={() => { setQ3Answer(true); setScreen('district') }} className="w-full bg-[#BF0A30] text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-red-700">
                {t(lang, 'q3_yes')}
              </button>
              <button onClick={() => { setQ3Answer(false); setScreen('district') }} className="w-full bg-[#15803D] text-white text-lg font-bold rounded-2xl py-5 shadow-md active:scale-95 transition-all hover:bg-green-700">
                {t(lang, 'q3_no')}
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'district') {
    return (
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-col px-4 pt-6 pb-6 gap-4 max-w-lg mx-auto w-full">
          <button onClick={() => setScreen('q3')} className="self-start text-sm text-gray-500 hover:text-gray-800 transition-colors">
            {'← ' + t(lang, 'back')}
          </button>
          <div className="text-center">
            <h2 className="text-xl font-extrabold">{t(lang, 'district_title')}</h2>
            <p className="text-gray-500 text-sm mt-1">{t(lang, 'district_subtitle')}</p>
          </div>
          <div className="flex flex-col gap-2">
            {districts.map((d) => (
              <button
                key={d.slug}
                onClick={() => { setSelectedDistrict(d); setScreen('steps') }}
                className={`w-full text-start rounded-xl px-4 py-3 border-2 transition-all active:scale-95 ${d.high_risk ? 'border-red-300 bg-red-50 text-red-800 hover:bg-red-100' : 'border-gray-200 bg-white hover:border-[#15803D] hover:bg-green-50'}`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-bold text-base">{lang === 'ar' ? d.name_ar : d.name_en}</span>
                    <span className="text-xs text-gray-500 block">{lang === 'ar' ? d.governorate_ar : d.governorate_en}</span>
                  </div>
                  {d.high_risk && (
                    <span className="text-xs font-bold text-red-600 bg-red-100 rounded-full px-2 py-0.5 whitespace-nowrap">
                      {lang === 'ar' ? 'منطقة خطر' : 'High risk'}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (screen === 'steps' && currentSequence && selectedDistrict) {
    const allStepsText = currentSequence.steps
      .map((s: Step, i: number) => {
        const num = i + 1
        const title = lang === 'ar' ? s.title_ar : s.title_en
        const body = lang === 'ar' ? s.body_ar : s.body_en
        return `${t(lang, 'step_label')} ${num}: ${title}\n${body}${s.phone ? '\n' + s.phone : ''}${s.url ? '\n' + s.url : ''}`
      })
      .join('\n\n')

    const districtNote = lang === 'ar' ? selectedDistrict.note_ar : selectedDistrict.note_en

    return (
      <div className="flex flex-col">
        <Header />
        <div className="flex flex-col px-4 pt-6 pb-6 gap-5 max-w-lg mx-auto w-full">
          <div className="flex items-center justify-between">
            <button onClick={() => setScreen('district')} className="text-sm text-gray-500 hover:text-gray-800 transition-colors">
              {'← ' + t(lang, 'back')}
            </button>
            <span className="text-sm font-bold text-gray-600">
              {lang === 'ar' ? selectedDistrict.name_ar : selectedDistrict.name_en}
            </span>
          </div>

          {selectedDistrict.high_risk && districtNote && (
            <div className="bg-red-50 border-2 border-red-300 rounded-xl px-4 py-3">
              <p className="text-red-700 font-bold text-sm">{t(lang, 'high_risk_warning')}</p>
              <p className="text-red-600 text-sm mt-1 leading-relaxed">{districtNote}</p>
            </div>
          )}

          <div className="text-center">
            <h2 className="text-xl font-extrabold">{t(lang, 'steps_title')}</h2>
            <p className="text-gray-500 text-sm">{t(lang, 'steps_subtitle')}</p>
          </div>

          <div className="flex flex-col gap-4">
            {currentSequence.steps.map((step: Step, index: number) => {
              const title = lang === 'ar' ? step.title_ar : step.title_en
              const body = lang === 'ar' ? step.body_ar : step.body_en
              const fallback = lang === 'ar' ? step.fallback_ar : step.fallback_en
              const phoneLabel = lang === 'ar' ? step.phone_label_ar : step.phone_label_en
              const urlLabel = lang === 'ar' ? step.url_label_ar : step.url_label_en
              const whatsappText = lang === 'ar' ? step.whatsapp_ar : step.whatsapp_en
              return (
                <div key={index} className="bg-white rounded-2xl border-2 border-gray-100 shadow-sm overflow-hidden">
                  <div className="flex items-start gap-3 px-4 pt-4 pb-2">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#15803D] text-white font-extrabold text-sm flex items-center justify-center mt-0.5">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-base leading-tight cursor-pointer" onClick={() => speakText(title + '. ' + body)}>
                          {title}
                        </h3>
                        {step.is_free && (
                          <span className="text-[10px] font-bold bg-green-100 text-green-700 rounded-full px-2 py-0.5 flex-shrink-0">
                            {t(lang, 'free_badge')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <p className="px-4 pb-3 text-sm text-gray-600 leading-relaxed">{body}</p>
                  {fallback && (
                    <p className="px-4 pb-3 text-xs text-gray-400 italic leading-relaxed">
                      {t(lang, 'if_no_answer')} {fallback}
                    </p>
                  )}
                  <div className="flex flex-col gap-2 px-4 pb-4">
                    {step.phone && (
                      <a href={`tel:${step.phone}`} className="flex items-center justify-center gap-2 w-full bg-[#15803D] text-white font-bold rounded-xl py-3 text-base active:scale-95 transition-all hover:bg-green-700">
                        {phoneLabel ?? t(lang, 'call_now')} {step.phone}
                      </a>
                    )}
                    {step.url && (
                      <a href={step.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white font-bold rounded-xl py-3 text-base active:scale-95 transition-all hover:bg-blue-700">
                        {urlLabel ?? t(lang, 'open_site')}
                      </a>
                    )}
                    <a href={buildWhatsAppUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold rounded-xl py-2.5 text-sm active:scale-95 transition-all hover:bg-green-500">
                      {t(lang, 'share_whatsapp')}
                    </a>
                  </div>
                </div>
              )
            })}
          </div>

          {!selectedDistrict.high_risk && districtNote && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
              <p className="text-xs font-bold text-amber-700 mb-1">{t(lang, 'district_note_label')}</p>
              <p className="text-sm text-amber-800 leading-relaxed">{districtNote}</p>
            </div>
          )}

          <div className="flex flex-col gap-3 pt-2">
            <a href={buildWhatsAppUrl(allStepsText)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full bg-[#25D366] text-white font-bold rounded-2xl py-4 text-base active:scale-95 transition-all hover:bg-green-500">
              {t(lang, 'share_whatsapp')}
            </a>
            <button onClick={startOver} className="w-full border-2 border-gray-200 text-gray-600 font-bold rounded-2xl py-3 text-base active:scale-95 transition-all hover:border-gray-400 hover:text-gray-800">
              {t(lang, 'start_over')}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return null
}
