import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Shakti Packaging | HDPE & PP Woven Bag Manufacturer in India',
  description:
    'Shakti Packaging is a leading Indian manufacturer of HDPE & PP woven bags, HDPE fabric rolls, stretch film, and custom industrial packaging for agriculture, cement, fertilizer, food, and chemical sectors. Bulk manufacturing with PAN India supply.',
  generator: 'v0.app',
  keywords: [
    'HDPE woven bags',
    'PP woven bags',
    'HDPE fabric rolls',
    'stretch film',
    'industrial packaging manufacturer India',
    'woven bag manufacturer',
  ],
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#0f2747',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`light ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
