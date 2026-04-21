'use client'

import { Play, Clock } from 'lucide-react'
import { useAudioStore } from '@/store/audioStore'
import { Badge } from '@/components/ui/badge'
import { cn, CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/utils'
import type { Track } from '@/types'

interface TrackCardProps {
  track: Track
  className?: string
}

export function TrackCard({ track, className }: TrackCardProps) {
  const { currentTrack, isPlaying, setTrack, setIsPlaying } = useAudioStore()
  const isActive = currentTrack?.id === track.id
  const isCurrentlyPlaying = isActive && isPlaying

  const handlePlay = () => {
    if (isActive) {
      setIsPlaying(!isPlaying)
    } else {
      setTrack(track)
      setIsPlaying(true)
    }
  }

  return (
    <div
      className={cn(
        'group relative rounded-2xl border p-4 transition-all duration-200 cursor-pointer',
        isActive
          ? 'border-opacity-40 bg-opacity-5'
          : 'border-border bg-surface hover:bg-surface-2 hover:border-border-light',
        className
      )}
      style={isActive ? { borderColor: track.preset.color, backgroundColor: track.preset.color + '08' } : {}}
      onClick={handlePlay}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="colored" color={track.preset.color}>
            {track.preset.band.toUpperCase()}
          </Badge>
          <Badge variant="default">
            {CATEGORY_ICONS[track.category]} {CATEGORY_LABELS[track.category]}
          </Badge>
          {track.isFeatured && (
            <Badge variant="colored" color="#f59e0b">
              Featured
            </Badge>
          )}
        </div>

        {/* Play button */}
        <button
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all',
            isCurrentlyPlaying
              ? 'text-white shadow-lg'
              : 'bg-surface-3 text-text-muted group-hover:text-text group-hover:bg-surface-2'
          )}
          style={isCurrentlyPlaying ? { backgroundColor: track.preset.color } : {}}
          onClick={(e) => { e.stopPropagation(); handlePlay() }}
        >
          <Play size={15} fill={isCurrentlyPlaying ? 'white' : 'none'} />
        </button>
      </div>

      {/* Title + description */}
      <h3 className="text-sm font-semibold text-text mb-1">{track.title}</h3>
      <p className="text-xs text-text-muted line-clamp-2 mb-3">{track.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-xs text-text-muted">
          <Clock size={12} />
          <span>{track.durationMinutes} min</span>
        </div>
        {track.corporateUseCase && (
          <span className="text-xs text-text-muted truncate max-w-[140px] text-right">
            {track.corporateUseCase}
          </span>
        )}
      </div>

      {/* Active waveform indicator */}
      {isCurrentlyPlaying && (
        <div className="absolute top-3 right-3 flex items-center gap-0.5 h-4">
          {[0.5, 1, 0.7, 0.9, 0.6].map((h, i) => (
            <div
              key={i}
              className="w-0.5 rounded-full animate-wave"
              style={{
                height: `${h * 14}px`,
                backgroundColor: track.preset.color,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
