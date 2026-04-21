import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'WakeUp Life | Your Best Self | Spiritual Intelligence Portal',
  description: 'Discover your fullest potential with WakeUp Life. A premium transformative system for mental clarity, elite performance, and spiritual intelligence.',
  keywords: ['spiritual intelligence', 'mental clarity', 'life coaching', 'personal development', 'WakeUp Score', 'meditation', 'mindfulness'],
  authors: [{ name: 'WakeUp Life' }],
  openGraph: {
    title: 'WakeUp Life | Spiritual Intelligence Portal',
    description: 'Be Still. Awake. Let Go & Flow.',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#f9f5f0',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} bg-white`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
