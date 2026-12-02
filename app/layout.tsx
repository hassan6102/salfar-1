import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SALFAR HUB — Marketing that grows your business',
  description: 'SALFAR HUB is an independent digital agency helping ambitious businesses look premium, attract customers, and generate real results.',
  generator: 'SALFAR HUB',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0F0419',
  userScalable: true,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-[#0F0419]">
      <body className="antialiased">{children}{process.env.NODE_ENV === 'production' && <Analytics />}</body>
    </html>
  )
}