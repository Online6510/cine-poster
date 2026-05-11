import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cine Mongolia Showcase',
  description: '3D scroll showcase landing page for Cine Mongolia'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  )
}
