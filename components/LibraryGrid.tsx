'use client'

import { useState } from 'react'
import { TrackCard } from '@/components/TrackCard'
import { TRACKS } from '@/lib/audio/frequencies'
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { Category, FrequencyBand } from '@/types'

const ALL_CATEGORIES: Category[] = ['focus', 'sleep', 'meditation', 'creativity', 'stress-relief', 'energy', 'healing']
const ALL_BANDS: FrequencyBand[] = ['delta', 'theta', 'alpha', 'beta', 'gamma']

export function LibraryGrid() {
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all')
  const [activeBand, setActiveBand] = useState<FrequencyBand | 'all'>('all')

  const filtered = TRACKS.filter((t) => {
    const catMatch = activeCategory === 'all' || t.category === activeCategory
    const bandMatch = activeBand === 'all' || t.preset.band === activeBand
    return catMatch && bandMatch
  })

  return (
    <div className="space-y-6">
      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        <FilterPill active={activeCategory === 'all'} onClick={() => setActiveCategory('all')}>
          All
        </FilterPill>
        {ALL_CATEGORIES.map((cat) => (
          <FilterPill
            key={cat}
            active={activeCategory === cat}
            onClick={() => setActiveCategory(cat)}
          >
            {CATEGORY_ICONS[cat]} {CATEGORY_LABELS[cat]}
          </FilterPill>
        ))}
      </div>

      {/* Band filters */}
      <div className="flex flex-wrap gap-2">
        <FilterPill active={activeBand === 'all'} onClick={() => setActiveBand('all')} size="sm">
          All Bands
        </FilterPill>
        {ALL_BANDS.map((band) => (
          <FilterPill
            key={band}
            active={activeBand === band}
            onClick={() => setActiveBand(band)}
            size="sm"
          >
            {band.charAt(0).toUpperCase() + band.slice(1)}
          </FilterPill>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-text-muted">
          No tracks match these filters.
        </div>
      )}
    </div>
  )
}

function FilterPill({
  children,
  active,
  onClick,
  size = 'md',
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
  size?: 'sm' | 'md'
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'rounded-full font-medium transition-all',
        size === 'md' ? 'px-3.5 py-1.5 text-sm' : 'px-3 py-1 text-xs',
        active
          ? 'bg-primary text-white shadow-md shadow-primary/20'
          : 'bg-surface-2 text-text-muted hover:text-text hover:bg-surface-3 border border-border'
      )}
    >
      {children}
    </button>
  )
}
