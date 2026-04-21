import { LibraryGrid } from '@/components/LibraryGrid'

export const metadata = {
  title: 'Session Library — SoundMind Pro',
  description: 'Browse binaural beats and sound healing sessions for focus, sleep, creativity, and more.',
}

export default function LibraryPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-text mb-1">Session Library</h1>
        <p className="text-text-muted text-sm">
          Select a session to load it into the player. Use filters to find the right sound for your moment.
        </p>
      </div>
      <LibraryGrid />
    </div>
  )
}
