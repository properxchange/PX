'use client'

import { cn } from '@/lib/utils'
import { AMBIENT_SOUNDS } from '@/lib/audio/frequencies'
import { Slider } from '@/components/ui/slider'
import { useAudioStore } from '@/store/audioStore'
import type { AmbientSound } from '@/types'

export function SoundMixer() {
  const { ambientSound, ambientVolume, setAmbientSound, setAmbientVolume } = useAudioStore()

  const handleSelect = (sound: AmbientSound) => {
    setAmbientSound(sound.id === 'none' ? null : sound)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-medium text-text-muted uppercase tracking-wider">Ambient Layer</h3>

      <div className="grid grid-cols-4 gap-2">
        {AMBIENT_SOUNDS.map((sound) => {
          const isSelected =
            sound.id === 'none'
              ? ambientSound === null
              : ambientSound?.id === sound.id

          return (
            <button
              key={sound.id}
              onClick={() => handleSelect(sound)}
              className={cn(
                'flex flex-col items-center gap-1.5 p-2.5 rounded-xl border text-center transition-all',
                isSelected
                  ? 'border-opacity-60 bg-opacity-10'
                  : 'border-border bg-surface hover:bg-surface-2'
              )}
              style={
                isSelected && sound.id !== 'none'
                  ? { borderColor: sound.color, backgroundColor: sound.color + '15' }
                  : isSelected
                  ? { borderColor: '#4a5568', backgroundColor: '#4a556820' }
                  : {}
              }
            >
              <span className="text-xl leading-none">{sound.icon}</span>
              <span className="text-xs text-text-muted leading-tight">{sound.name}</span>
            </button>
          )
        })}
      </div>

      {ambientSound && ambientSound.id !== 'none' && (
        <div className="flex items-center gap-3">
          <span className="text-xs text-text-muted w-16">Volume</span>
          <Slider
            value={[ambientVolume]}
            min={0}
            max={1}
            step={0.01}
            onValueChange={([v]) => setAmbientVolume(v)}
            accentColor={ambientSound.color}
            className="flex-1"
          />
          <span className="text-xs text-text-muted w-8 text-right">
            {Math.round(ambientVolume * 100)}%
          </span>
        </div>
      )}
    </div>
  )
}
