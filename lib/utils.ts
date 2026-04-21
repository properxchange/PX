import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import type { Category, FrequencyBand } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function formatSeconds(seconds: number): string {
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export const CATEGORY_LABELS: Record<Category, string> = {
  focus: 'Deep Focus',
  sleep: 'Sleep',
  meditation: 'Meditation',
  creativity: 'Creativity',
  'stress-relief': 'Stress Relief',
  energy: 'Energy',
  healing: 'Healing',
}

export const BAND_LABELS: Record<FrequencyBand, string> = {
  delta: 'Delta',
  theta: 'Theta',
  alpha: 'Alpha',
  beta: 'Beta',
  gamma: 'Gamma',
}

export const CATEGORY_ICONS: Record<Category, string> = {
  focus: '🎯',
  sleep: '🌙',
  meditation: '🧘',
  creativity: '✨',
  'stress-relief': '🌿',
  energy: '⚡',
  healing: '💎',
}
