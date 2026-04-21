import { TrendingUp, Users, Clock, Brain, BarChart3, Crown } from 'lucide-react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CATEGORY_LABELS, CATEGORY_ICONS } from '@/lib/utils'
import type { TeamMember, DashboardStats } from '@/types'

export const metadata = {
  title: 'Team Dashboard — SoundMind Pro',
  description: 'Corporate wellness analytics and team management.',
}

// Demo data — replace with Supabase queries
const STATS: DashboardStats = {
  totalSessionsThisMonth: 847,
  totalMinutesThisMonth: 12480,
  activeUsersThisMonth: 64,
  mostPopularTrack: 'Deep Work Sprint',
  weeklySessionsGrowth: 23,
  avgSessionMinutes: 18,
}

const TEAM: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah@acme.com',
    role: 'admin',
    sessionsThisMonth: 42,
    totalMinutesThisMonth: 680,
    favoriteCategory: 'focus',
    lastActive: '2 hours ago',
  },
  {
    id: '2',
    name: 'Marcus Williams',
    email: 'marcus@acme.com',
    role: 'member',
    sessionsThisMonth: 31,
    totalMinutesThisMonth: 510,
    favoriteCategory: 'stress-relief',
    lastActive: '1 day ago',
  },
  {
    id: '3',
    name: 'Priya Nair',
    email: 'priya@acme.com',
    role: 'member',
    sessionsThisMonth: 28,
    totalMinutesThisMonth: 445,
    favoriteCategory: 'creativity',
    lastActive: '3 hours ago',
  },
  {
    id: '4',
    name: 'Tom Barrett',
    email: 'tom@acme.com',
    role: 'member',
    sessionsThisMonth: 19,
    totalMinutesThisMonth: 320,
    favoriteCategory: 'sleep',
    lastActive: 'Just now',
  },
  {
    id: '5',
    name: 'Aisha Okonkwo',
    email: 'aisha@acme.com',
    role: 'member',
    sessionsThisMonth: 15,
    totalMinutesThisMonth: 240,
    favoriteCategory: 'meditation',
    lastActive: '2 days ago',
  },
]

const WEEKLY_DATA = [
  { day: 'Mon', sessions: 28 },
  { day: 'Tue', sessions: 42 },
  { day: 'Wed', sessions: 38 },
  { day: 'Thu', sessions: 55 },
  { day: 'Fri', sessions: 48 },
  { day: 'Sat', sessions: 18 },
  { day: 'Sun', sessions: 12 },
]

const maxSessions = Math.max(...WEEKLY_DATA.map((d) => d.sessions))

const TOP_CATEGORIES = [
  { category: 'focus' as const, pct: 38 },
  { category: 'stress-relief' as const, pct: 24 },
  { category: 'sleep' as const, pct: 18 },
  { category: 'creativity' as const, pct: 12 },
  { category: 'meditation' as const, pct: 8 },
]

const CATEGORY_COLORS: Record<string, string> = {
  focus: '#10b981',
  'stress-relief': '#06b6d4',
  sleep: '#6366f1',
  creativity: '#8b5cf6',
  meditation: '#f59e0b',
}

export default function DashboardPage() {
  const hours = Math.floor(STATS.totalMinutesThisMonth / 60)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text">Team Dashboard</h1>
          <p className="text-sm text-text-muted mt-0.5">Acme Corp · April 2026</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          Enterprise Plan
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={<Brain size={18} className="text-primary" />}
          label="Sessions This Month"
          value={STATS.totalSessionsThisMonth.toLocaleString()}
          sub={`+${STATS.weeklySessionsGrowth}% vs last month`}
          positive
        />
        <StatCard
          icon={<Clock size={18} className="text-accent" />}
          label="Total Hours"
          value={`${hours}h`}
          sub={`${STATS.avgSessionMinutes}m avg session`}
        />
        <StatCard
          icon={<Users size={18} className="text-cyan-400" />}
          label="Active Users"
          value={STATS.activeUsersThisMonth.toString()}
          sub="out of 80 seats"
        />
        <StatCard
          icon={<TrendingUp size={18} className="text-emerald-400" />}
          label="Top Track"
          value={STATS.mostPopularTrack}
          sub="Most played this month"
          small
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly sessions chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-text">Weekly Sessions</h2>
              <BarChart3 size={16} className="text-text-muted" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-32">
              {WEEKLY_DATA.map(({ day, sessions }) => {
                const heightPct = (sessions / maxSessions) * 100
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex items-end justify-center" style={{ height: '100px' }}>
                      <div
                        className="w-full rounded-t-md bg-primary/40 hover:bg-primary/70 transition-colors cursor-default"
                        style={{ height: `${heightPct}%`, minHeight: '4px' }}
                        title={`${sessions} sessions`}
                      />
                    </div>
                    <span className="text-xs text-text-muted">{day}</span>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Category breakdown */}
        <Card>
          <CardHeader>
            <h2 className="text-sm font-semibold text-text">Category Breakdown</h2>
          </CardHeader>
          <CardContent className="space-y-3">
            {TOP_CATEGORIES.map(({ category, pct }) => (
              <div key={category} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-text-muted">
                    {CATEGORY_ICONS[category]} {CATEGORY_LABELS[category]}
                  </span>
                  <span className="text-text font-medium">{pct}%</span>
                </div>
                <div className="h-1.5 bg-surface-3 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, backgroundColor: CATEGORY_COLORS[category] }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Team table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-text">Top Users</h2>
            <span className="text-xs text-text-muted">80 total seats</span>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-xs font-medium text-text-muted px-5 py-3">Member</th>
                  <th className="text-left text-xs font-medium text-text-muted px-5 py-3">Role</th>
                  <th className="text-right text-xs font-medium text-text-muted px-5 py-3">Sessions</th>
                  <th className="text-right text-xs font-medium text-text-muted px-5 py-3">Minutes</th>
                  <th className="text-left text-xs font-medium text-text-muted px-5 py-3">Top Category</th>
                  <th className="text-left text-xs font-medium text-text-muted px-5 py-3">Last Active</th>
                </tr>
              </thead>
              <tbody>
                {TEAM.map((member, i) => (
                  <tr
                    key={member.id}
                    className="border-b border-border/50 last:border-0 hover:bg-surface-2/50 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium text-primary">
                          {member.name.split(' ').map((n) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-medium text-text flex items-center gap-1.5">
                            {member.name}
                            {i === 0 && <Crown size={12} className="text-amber-400" />}
                          </div>
                          <div className="text-xs text-text-muted">{member.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge variant={member.role === 'admin' ? 'colored' : 'default'} color="#7c3aed">
                        {member.role}
                      </Badge>
                    </td>
                    <td className="px-5 py-3.5 text-right font-medium text-text tabular-nums">
                      {member.sessionsThisMonth}
                    </td>
                    <td className="px-5 py-3.5 text-right text-text-muted tabular-nums">
                      {member.totalMinutesThisMonth}
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-xs">
                        {CATEGORY_ICONS[member.favoriteCategory]} {CATEGORY_LABELS[member.favoriteCategory]}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-text-muted text-xs">{member.lastActive}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
  sub,
  positive,
  small,
}: {
  icon: React.ReactNode
  label: string
  value: string
  sub: string
  positive?: boolean
  small?: boolean
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-text-muted">{label}</span>
          <div className="w-7 h-7 rounded-lg bg-surface-2 flex items-center justify-center">{icon}</div>
        </div>
        <div className={`font-bold text-text mb-0.5 ${small ? 'text-sm leading-tight' : 'text-2xl'}`}>
          {value}
        </div>
        <div className={`text-xs ${positive ? 'text-emerald-400' : 'text-text-muted'}`}>{sub}</div>
      </CardContent>
    </Card>
  )
}
