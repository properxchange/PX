'use client'

import { cn } from '@/lib/utils'
import type { FrequencyPreset } from '@/types'
import { FREQUENCY_PRESETS } from '@/lib/audio/frequencies'

interface FrequencySelectorProps {
  selected: FrequencyPreset | null
  onSelect: (preset: FrequencyPreset) => void
}

export function FrequencySelector({ selected, onSelect }: FrequencySelectorProps) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider">Frequency Band</h3>
      <div className="grid grid-cols-1 gap-2">
        {FREQUENCY_PRESETS.map((preset) => {
          const isSelected = selected?.id === preset.id
          return (
            <button
              key={preset.id}
              onClick={() => onSelect(preset)}
              className={cn(
                'flex items-center gap-3 p-3 rounded-xl border text-left transition-all',
                isSelected
                  ? 'border-opacity-60 bg-opacity-10'
                  : 'border-border bg-surface hover:bg-surface-2 hover:border-border-light'
              )}
              style={
                isSelected
                  ? { borderColor: preset.color, backgroundColor: preset.color + '15' }
                  : {}
              }
            >
              {/* Frequency dot */}
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: preset.color }}
              />

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-text">{preset.name}</span>
                  <span className="text-xs text-text-muted flex-shrink-0">{preset.tagline}</span>
                </div>
                <p className="text-xs text-text-muted mt-0.5 line-clamp-1">{preset.description}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
