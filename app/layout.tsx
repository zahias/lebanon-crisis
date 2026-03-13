import type { Metadata, Viewport } from 'next'
import { Cairo } from 'next/font/google'
import './globals.css'
import ClientRoot from '@/components/ClientRoot'

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'دليل الطوارئ — لبنان ٢٠٢٦',
  description: 'دليل طوارئ للمواطنين اللبنانيين النازحين — خطوات عملية للمأوى والرعاية الصحية',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'دليل الطوارئ',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  themeColor: '#BF0A30',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="font-cairo bg-[#FAFAF8] text-[#1C1C1E] antialiased">
        <ClientRoot>{children}</ClientRoot>
      </body>
    </html>
  )
}
