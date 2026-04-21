'use client'

import { useAudioStore } from '@/store/audioStore'
import { cn } from '@/lib/utils'

const DURATIONS = [5, 10, 15, 20, 30, 45, 60]

export function SessionTimer() {
  const { sessionDurationMinutes, setSessionDuration, isPlaying } = useAudioStore()

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider">Session Duration</h3>
      <div className="flex flex-wrap gap-2">
        {DURATIONS.map((min) => (
          <button
            key={min}
            disabled={isPlaying}
            onClick={() => setSessionDuration(min)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-sm font-medium transition-all border',
              sessionDurationMinutes === min
                ? 'bg-primary/10 border-primary/40 text-primary'
                : 'bg-surface border-border text-text-muted hover:text-text hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed'
            )}
          >
            {min}m
          </button>
        ))}
      </div>
    </div>
  )
}
