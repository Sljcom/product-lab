export interface UserProfile {
  id: string
  username: string
  wpmBest: number
  wpmAvg: number
  racesCount: number
  streak: number
  streakLastDate: string | null
  isPro: boolean
  proUntil: string | null
  createdAt: string
}

export interface RecentRace {
  id: string
  wpm: number
  accuracy: number
  durationMs: number
  raceType: 'daily' | 'multiplayer' | 'private'
  rank: number | null
  racedAt: string
  textTitle: string
  textCategory: string
}
