'use client'

import { useEffect, useRef, useCallback } from 'react'
import { Play, Pause, Square, Volume2 } from 'lucide-react'
import { useAudioStore } from '@/store/audioStore'
import { getAudioEngine } from '@/lib/audio/engine'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function AudioPlayer() {
  const {
    isPlaying,
    currentTrack,
    volume,
    ambientSound,
    ambientVolume,
    setIsPlaying,
    setVolume,
    tickElapsed,
    resetSession,
    elapsedSeconds,
    sessionDurationMinutes,
  } = useAudioStore()

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const engine = typeof window !== 'undefined' ? getAudioEngine() : null

  const stopAll = useCallback(() => {
    engine?.stop()
    engine?.stopNoise()
    setIsPlaying(false)
    if (timerRef.current) clearInterval(timerRef.current)
  }, [engine, setIsPlaying])

  // Start/stop engine when isPlaying changes
  useEffect(() => {
    if (!engine || !currentTrack) return

    if (isPlaying) {
      engine.play(currentTrack.preset.baseFrequency, currentTrack.preset.beatFrequency, volume)

      if (ambientSound && ambientSound.id !== 'none') {
        if (ambientSound.type === 'generated' && ambientSound.noiseType) {
          engine.playNoise(ambientSound.noiseType, ambientVolume)
        }
      }

      timerRef.current = setInterval(() => {
        tickElapsed()
      }, 1000)
    } else {
      engine.stop()
      engine.stopNoise()
      if (timerRef.current) clearInterval(timerRef.current)
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [isPlaying]) // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-stop when session duration reached
  useEffect(() => {
    if (elapsedSeconds >= sessionDurationMinutes * 60 && isPlaying) {
      stopAll()
    }
  }, [elapsedSeconds, sessionDurationMinutes, isPlaying, stopAll])

  // Sync volume
  useEffect(() => {
    engine?.setVolume(volume)
  }, [volume, engine])

  if (!currentTrack) return null

  const progressPct = Math.min((elapsedSeconds / (sessionDurationMinutes * 60)) * 100, 100)
  const remaining = Math.max(sessionDurationMinutes * 60 - elapsedSeconds, 0)
  const remMin = Math.floor(remaining / 60)
  const remSec = remaining % 60

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 border-t border-border bg-background/95 backdrop-blur-md">
      {/* Progress bar */}
      <div className="h-0.5 bg-surface-3">
        <div
          className="h-full transition-all duration-1000"
          style={{ width: `${progressPct}%`, backgroundColor: currentTrack.preset.color }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-4">
        {/* Track info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-lg"
            style={{ backgroundColor: currentTrack.preset.color + '22' }}
          >
            <WaveformIcon color={currentTrack.preset.color} isPlaying={isPlaying} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-text truncate">{currentTrack.title}</p>
            <p className="text-xs text-text-muted truncate">{currentTrack.preset.name} · {currentTrack.preset.beatFrequency} Hz</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsPlaying(!isPlaying)}
            className={cn(isPlaying && 'text-primary')}
          >
            {isPlaying ? <Pause size={18} /> : <Play size={18} />}
          </Button>
          <Button variant="ghost" size="icon" onClick={stopAll}>
            <Square size={16} />
          </Button>
        </div>

        {/* Timer */}
        <div className="text-sm font-mono text-text-muted tabular-nums">
          {remMin}:{remSec.toString().padStart(2, '0')}
        </div>

        {/* Volume */}
        <div className="hidden sm:flex items-center gap-2 w-28">
          <Volume2 size={15} className="text-text-muted flex-shrink-0" />
          <Slider
            value={[volume]}
            min={0}
            max={1}
            step={0.01}
            onValueChange={([v]) => setVolume(v)}
            accentColor={currentTrack.preset.color}
          />
        </div>
      </div>
    </div>
  )
}

function WaveformIcon({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  return (
    <div className="flex items-center gap-0.5 h-5">
      {[0.4, 0.8, 1, 0.6, 0.9].map((h, i) => (
        <div
          key={i}
          className={cn('w-1 rounded-full', isPlaying && 'animate-wave')}
          style={{
            height: `${h * 20}px`,
            backgroundColor: color,
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${0.8 + i * 0.15}s`,
          }}
        />
      ))}
    </div>
  )
}
