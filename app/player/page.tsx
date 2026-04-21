import { Suspense } from 'react'
import { PlayerClient } from './PlayerClient'

export const metadata = {
  title: 'Player — SoundMind Pro',
  description: 'Binaural beats player with frequency selector, ambient mixer, and session timer.',
}

export default function PlayerPage() {
  return (
    <Suspense fallback={<PlayerSkeleton />}>
      <PlayerClient />
    </Suspense>
  )
}

function PlayerSkeleton() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 animate-pulse">
        <div className="lg:col-span-3 space-y-6">
          <div className="h-80 rounded-2xl bg-surface border border-border" />
          <div className="h-24 rounded-2xl bg-surface border border-border" />
          <div className="h-32 rounded-2xl bg-surface border border-border" />
        </div>
        <div className="lg:col-span-2">
          <div className="h-96 rounded-2xl bg-surface border border-border" />
        </div>
      </div>
    </div>
  )
}
