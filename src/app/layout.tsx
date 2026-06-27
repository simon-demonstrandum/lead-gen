import type { Metadata } from 'next'
import { DM_Sans, Source_Serif_4 } from 'next/font/google'
import './globals.css'
import GoogleTagManager, { GTMNoScript } from '@/components/GoogleTagManager'
import CookieBanner from '@/components/CookieBanner'
import ConsentUpdater from '@/components/ConsentUpdater'
import { APP_CONFIG } from '@/lib/config'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-serif' })

export const metadata: Metadata = {
  title: APP_CONFIG.name,
  description: APP_CONFIG.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${sourceSerif.variable}`}>
      <head>
        <GoogleTagManager />
      </head>
      <body className="flex flex-col min-h-screen">
        <GTMNoScript />
        {children}
        <CookieBanner />
        <ConsentUpdater />
      </body>
    </html>
  )
}
