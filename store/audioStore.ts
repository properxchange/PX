import { create } from 'zustand'
import type { Track, AmbientSound } from '@/types'

interface AudioState {
  isPlaying: boolean
  currentTrack: Track | null
  volume: number
  ambientSound: AmbientSound | null
  ambientVolume: number
  sessionDurationMinutes: number
  elapsedSeconds: number
  isTimerRunning: boolean

  setTrack: (track: Track) => void
  setIsPlaying: (v: boolean) => void
  setVolume: (v: number) => void
  setAmbientSound: (s: AmbientSound | null) => void
  setAmbientVolume: (v: number) => void
  setSessionDuration: (minutes: number) => void
  tickElapsed: () => void
  resetSession: () => void
}

export const useAudioStore = create<AudioState>((set) => ({
  isPlaying: false,
  currentTrack: null,
  volume: 0.7,
  ambientSound: null,
  ambientVolume: 0.3,
  sessionDurationMinutes: 10,
  elapsedSeconds: 0,
  isTimerRunning: false,

  setTrack: (track) => set({ currentTrack: track, elapsedSeconds: 0 }),
  setIsPlaying: (v) => set({ isPlaying: v, isTimerRunning: v }),
  setVolume: (v) => set({ volume: v }),
  setAmbientSound: (s) => set({ ambientSound: s }),
  setAmbientVolume: (v) => set({ ambientVolume: v }),
  setSessionDuration: (minutes) => set({ sessionDurationMinutes: minutes, elapsedSeconds: 0 }),
  tickElapsed: () =>
    set((state) => ({
      elapsedSeconds: state.elapsedSeconds + 1,
    })),
  resetSession: () => set({ elapsedSeconds: 0, isPlaying: false, isTimerRunning: false }),
}))
