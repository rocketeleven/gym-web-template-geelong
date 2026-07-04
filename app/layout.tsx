import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Oswald, Inter } from 'next/font/google'
import './globals.css'

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SureFit Training | Group Training & Personal Training in South Geelong',
  description:
    'SureFit Training in South Geelong helps everyday athletes build strength, fitness and confidence through group training, personal coaching and progressive strength programs. Start with 20 days for $20.',
  keywords: [
    'SureFit Training',
    'South Geelong gym',
    'Geelong gym',
    'group training Geelong',
    'personal training Geelong',
    'strength training Geelong',
    'fitness training South Geelong',
    '20 days for $20 gym Geelong',
    'HyperStrength',
    'Accelerate training',
  ],
  generator: 'v0.app',
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
