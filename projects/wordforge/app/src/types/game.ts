// WordForge game types

export type GamePhase = 'idle' | 'playing' | 'results'

export interface LetterTile {
  id: string         // unique id for React keys
  letter: string     // uppercase single character
  used: boolean      // part of a previously submitted word
}

export interface SubmittedWord {
  word: string
  score: number
  isCombo: boolean
  comboMultiplier: number
}

export interface GameState {
  phase: GamePhase
  puzzleNumber: number      // day index (1 = first day, 2 = second, etc.)
  tiles: LetterTile[]       // the forge grid letters
  currentWord: string[]     // letter ids currently selected (in order)
  submittedWords: SubmittedWord[]
  totalScore: number
  timeRemaining: number     // seconds
  lastWordWasCombo: boolean
  percentile: number | null // % of players beaten (after game, from leaderboard)
}

export interface LeaderboardEntry {
  id: string
  nickname: string
  score: number
  wordCount: number
  bestWord: string
  puzzleNumber: number
  createdAt: string
}

export interface ShareData {
  score: number
  wordCount: number
  puzzleNumber: number
  percentile: number | null
}
