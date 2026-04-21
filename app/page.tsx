import Link from 'next/link'
import { TRACKS, FREQUENCY_PRESETS } from '@/lib/audio/frequencies'
import { TrackCard } from '@/components/TrackCard'
import { CATEGORY_LABELS } from '@/lib/utils'

const STATS = [
  { value: '10+', label: 'Science-backed tracks' },
  { value: '5', label: 'Frequency bands' },
  { value: '7', label: 'Wellness categories' },
  { value: '∞', label: 'Corporate team seats' },
]

const CORPORATE_BENEFITS = [
  {
    icon: '🎯',
    title: 'Sharper Focus',
    body: 'Beta and alpha waves help your team enter deep work states faster, reducing cognitive warm-up time.',
  },
  {
    icon: '🌿',
    title: 'Stress Resilience',
    body: 'Guided alpha sessions lower cortisol levels and activate the parasympathetic nervous system.',
  },
  {
    icon: '💡',
    title: 'Creative Output',
    body: 'Theta wave programming unlocks lateral thinking and novel connections for innovation sessions.',
  },
  {
    icon: '😴',
    title: 'Executive Recovery',
    body: 'Delta sleep programming helps leaders recover faster and arrive refreshed for high-stakes decisions.',
  },
  {
    icon: '📊',
    title: 'Team Analytics',
    body: 'Track wellness engagement across your organization with real-time usage dashboards.',
  },
  {
    icon: '🏷️',
    title: 'White-label Ready',
    body: 'Deploy under your brand. Custom domain, logo, and color scheme for a seamless employee experience.',
  },
]

export default function HomePage() {
  const featured = TRACKS.filter((t) => t.isFeatured)

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Corporate Wellness Platform
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-6">
            <span className="text-gradient">Sound that transforms</span>
            <br />
            <span className="text-text">how your team thinks</span>
          </h1>

          <p className="text-lg text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            Science-backed binaural beats and sound healing sessions for focus, creativity, sleep,
            and stress relief. Built for high-performing corporate teams.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/library"
              className="px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors shadow-lg shadow-primary/25 text-sm"
            >
              Explore the Library
            </Link>
            <Link
              href="/player"
              className="px-6 py-3 rounded-xl bg-surface-2 border border-border text-text font-medium hover:bg-surface-3 transition-colors text-sm"
            >
              Try the Player →
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-surface/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {STATS.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-gradient mb-1">{value}</div>
              <div className="text-sm text-text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Frequency bands */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-text mb-2">Five frequency bands. One platform.</h2>
          <p className="text-text-muted">Each band is engineered for a distinct cognitive and physiological state.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {FREQUENCY_PRESETS.map((preset) => (
            <Link
              key={preset.id}
              href={`/player?preset=${preset.id}`}
              className="group p-4 rounded-2xl border border-border bg-surface hover:bg-surface-2 hover:border-border-light transition-all text-center"
            >
              <div
                className="w-8 h-8 rounded-full mx-auto mb-3"
                style={{ backgroundColor: preset.color + '33', border: `1px solid ${preset.color}44` }}
              >
                <div
                  className="w-3 h-3 rounded-full mx-auto mt-2.5"
                  style={{ backgroundColor: preset.color }}
                />
              </div>
              <div className="text-sm font-semibold text-text mb-0.5">{preset.name}</div>
              <div className="text-xs text-text-muted">{preset.tagline}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured tracks */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-text">Featured Sessions</h2>
          <Link href="/library" className="text-sm text-primary hover:text-primary-light transition-colors">
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
          {featured.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </section>

      {/* Corporate benefits */}
      <section className="border-t border-border bg-surface/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-text mb-2">Built for enterprise wellness</h2>
            <p className="text-text-muted max-w-xl mx-auto">
              Deploy SoundMind Pro as a white-labeled benefit for your team — from 10 to 10,000 employees.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORPORATE_BENEFITS.map(({ icon, title, body }) => (
              <div key={title} className="p-5 rounded-2xl border border-border bg-surface hover:bg-surface-2 transition-all">
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="text-sm font-semibold text-text mb-1.5">{title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary-light transition-colors shadow-lg shadow-primary/25 text-sm"
            >
              View Team Dashboard →
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
