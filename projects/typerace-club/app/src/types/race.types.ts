export type RaceStatus = 'idle' | 'countdown' | 'racing' | 'finished'

export interface RaceText {
  id: string
  text: string
  title: string
  author: string | null
  category: string
  raceDate?: string
}

export interface RacerProgress {
  userId: string
  username: string
  progress: number  // 0-100
  wpm: number
  accuracy: number
  isBot?: boolean
  finished?: boolean
}

export interface RaceResult {
  wpm: number
  accuracy: number
  durationMs: number
  rank: number
  totalRacers: number
  raceDate: string
  text: RaceText
}
