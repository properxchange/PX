export type FrequencyBand = 'delta' | 'theta' | 'alpha' | 'beta' | 'gamma'

export type Category =
  | 'focus'
  | 'sleep'
  | 'meditation'
  | 'creativity'
  | 'stress-relief'
  | 'energy'
  | 'healing'

export interface FrequencyPreset {
  id: string
  band: FrequencyBand
  name: string
  tagline: string
  description: string
  baseFrequency: number  // carrier tone (Hz)
  beatFrequency: number  // binaural beat (Hz, difference between ears)
  color: string
  gradient: string
  benefits: string[]
}

export interface AmbientSound {
  id: string
  name: string
  icon: string
  type: 'generated' | 'file'
  url?: string
  noiseType?: 'white' | 'pink' | 'brown'
  color: string
}

export interface Track {
  id: string
  title: string
  description: string
  category: Category
  preset: FrequencyPreset
  durationMinutes: number
  tags: string[]
  isFeatured?: boolean
  corporateUseCase?: string
}

export interface TeamMember {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'member'
  sessionsThisMonth: number
  totalMinutesThisMonth: number
  favoriteCategory: Category
  lastActive: string
}

export interface DashboardStats {
  totalSessionsThisMonth: number
  totalMinutesThisMonth: number
  activeUsersThisMonth: number
  mostPopularTrack: string
  weeklySessionsGrowth: number
  avgSessionMinutes: number
}
