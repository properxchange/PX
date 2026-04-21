import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { NavBar } from '@/components/NavBar'
import { AudioPlayer } from '@/components/AudioPlayer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'SoundMind Pro — Binaural Beats & Sound Healing for Corporate Wellness',
  description:
    'Science-backed binaural beats and sound healing sessions for focus, sleep, stress relief, and peak performance. Built for corporate wellness programs.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-background">
        <NavBar />
        <main className="pt-16 pb-24">{children}</main>
        <AudioPlayer />
      </body>
    </html>
  )
}
