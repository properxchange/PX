'use client'

import { useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import { Play, Pause, Volume2, Info } from 'lucide-react'
import { useAudioStore } from '@/store/audioStore'
import { TRACKS, FREQUENCY_PRESETS } from '@/lib/audio/frequencies'
import { FrequencySelector } from '@/components/FrequencySelector'
import { SoundMixer } from '@/components/SoundMixer'
import { SessionTimer } from '@/components/SessionTimer'
import { AIScriptModal } from '@/components/AIScriptModal'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { CATEGORY_LABELS, CATEGORY_ICONS, formatSeconds } from '@/lib/utils'
import type { FrequencyPreset } from '@/types'

export function PlayerClient() {
  const searchParams = useSearchParams()
  const {
    currentTrack,
    isPlaying,
    volume,
    elapsedSeconds,
    sessionDurationMinutes,
    setTrack,
    setIsPlaying,
    setVolume,
  } = useAudioStore()

  useEffect(() => {
    const presetId = searchParams.get('preset')
    if (presetId) {
      const track = TRACKS.find((t) => t.preset.id === presetId) ?? TRACKS[0]
      setTrack(track)
    } else if (!currentTrack) {
      setTrack(TRACKS[0])
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handlePresetSelect = (preset: FrequencyPreset) => {
    const track = TRACKS.find((t) => t.preset.id === preset.id)
    if (track) {
      setTrack(track)
    } else {
      setTrack({
        id: preset.id,
        title: preset.name,
        description: preset.description,
        category: 'meditation',
        preset,
        durationMinutes: sessionDurationMinutes,
        tags: preset.benefits,
      })
    }
  }

  const progressPct = Math.min((elapsedSeconds / (sessionDurationMinutes * 60)) * 100, 100)

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Main player panel */}
        <div className="lg:col-span-3 space-y-6">
          <div
            className="relative rounded-2xl border p-6 overflow-hidden"
            style={
              currentTrack
                ? { borderColor: currentTrack.preset.color + '44', backgroundColor: currentTrack.preset.color + '08' }
                : { borderColor: '#2a2a45' }
            }
          >
            {currentTrack && (
              <div
                className="absolute -top-20 -right-20 w-48 h-48 rounded-full blur-3xl opacity-20 pointer-events-none"
                style={{ backgroundColor: currentTrack.preset.color }}
              />
            )}

            {currentTrack ? (
              <>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="colored" color={currentTrack.preset.color}>
                        {currentTrack.preset.band.toUpperCase()} · {currentTrack.preset.beatFrequency} Hz
                      </Badge>
                      <Badge variant="default">
                        {CATEGORY_ICONS[currentTrack.category]} {CATEGORY_LABELS[currentTrack.category]}
                      </Badge>
                    </div>
                    <h2 className="text-xl font-bold text-text">{currentTrack.title}</h2>
                    <p className="text-sm text-text-muted mt-1">{currentTrack.description}</p>
                  </div>
                  <AIScriptModal track={currentTrack} />
                </div>

                {/* Benefits */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {currentTrack.preset.benefits.map((b) => (
                    <span
                      key={b}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: currentTrack.preset.color + '20', color: currentTrack.preset.color }}
                    >
                      {b}
                    </span>
                  ))}
                </div>

                {/* Waveform visualizer */}
                <div className="flex items-center justify-center gap-1 h-14 mb-5">
                  {Array.from({ length: 32 }).map((_, i) => {
                    const heights = [0.3, 0.5, 0.8, 0.6, 1, 0.7, 0.9, 0.4, 0.6, 0.8, 0.5, 0.7, 1, 0.6, 0.4, 0.9, 0.7, 0.5, 0.8, 0.6, 1, 0.4, 0.7, 0.9, 0.5, 0.6, 0.8, 0.3, 0.7, 0.9, 0.5, 0.6]
                    const h = heights[i] * 48
                    return (
                      <div
                        key={i}
                        className={isPlaying ? 'animate-wave' : ''}
                        style={{
                          width: '3px',
                          height: `${h}px`,
                          borderRadius: '2px',
                          backgroundColor: isPlaying ? currentTrack.preset.color : currentTrack.preset.color + '40',
                          animationDelay: `${(i * 0.05) % 0.8}s`,
                          animationDuration: `${0.6 + (i % 5) * 0.2}s`,
                          transition: 'background-color 0.3s',
                        }}
                      />
                    )
                  })}
                </div>

                {/* Progress */}
                <div className="space-y-2 mb-5">
                  <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${progressPct}%`, backgroundColor: currentTrack.preset.color }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-text-muted">
                    <span>{formatSeconds(elapsedSeconds)}</span>
                    <span>{formatSeconds(sessionDurationMinutes * 60)}</span>
                  </div>
                </div>

                {/* Play/pause */}
                <div className="flex items-center gap-4">
                  <Button
                    size="lg"
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex-1 gap-2"
                    style={{
                      backgroundColor: currentTrack.preset.color,
                      boxShadow: `0 4px 20px ${currentTrack.preset.color}40`,
                    }}
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    {isPlaying ? 'Pause' : 'Play Session'}
                  </Button>
                </div>

                {/* Volume */}
                <div className="flex items-center gap-3 mt-4">
                  <Volume2 size={15} className="text-text-muted flex-shrink-0" />
                  <Slider
                    value={[volume]}
                    min={0}
                    max={1}
                    step={0.01}
                    onValueChange={([v]) => setVolume(v)}
                    accentColor={currentTrack.preset.color}
                  />
                  <span className="text-xs text-text-muted w-8 text-right">
                    {Math.round(volume * 100)}%
                  </span>
                </div>
              </>
            ) : (
              <div className="text-center py-10 text-text-muted">
                <p className="text-sm">Select a frequency band or session to begin.</p>
              </div>
            )}
          </div>

          {/* Session timer */}
          <div className="rounded-2xl border border-border bg-surface p-5">
            <SessionTimer />
          </div>

          {/* Sound mixer */}
          <div className="rounded-2xl border border-border bg-surface p-5">
            <SoundMixer />
          </div>
        </div>

        {/* Frequency selector sidebar */}
        <div className="lg:col-span-2">
          <div className="sticky top-20 rounded-2xl border border-border bg-surface p-5">
            <FrequencySelector
              selected={currentTrack?.preset ?? null}
              onSelect={handlePresetSelect}
            />

            {currentTrack && (
              <div className="mt-5 pt-5 border-t border-border">
                <div className="flex items-start gap-2">
                  <Info size={14} className="text-text-muted mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-text-muted leading-relaxed">
                    Binaural beats require stereo headphones. The perceived beat is the difference
                    between the left ({currentTrack.preset.baseFrequency} Hz) and right (
                    {currentTrack.preset.baseFrequency + currentTrack.preset.beatFrequency} Hz) channels.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
