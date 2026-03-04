import { create } from 'zustand'
import type { GameState, GamePhase, SubmittedWord } from '@/types/game'
import {
  generateTiles,
  getTodayPuzzleNumber,
  buildSubmittedWord,
  markTilesUsed,
  canFormFromTiles,
} from '@/lib/puzzleEngine'
import { isValidWord } from '@/lib/dictionary'

// localStorage keys
const LS_COMPLETED_KEY = 'wf_completed_puzzle'
const LS_STREAK_KEY = 'wf_streak'
const LS_LAST_PLAYED_KEY = 'wf_last_played'

interface CompletedPuzzle {
  puzzleNumber: number
  score: number
  wordCount: number
}

function loadCompletedToday(puzzleNumber: number): CompletedPuzzle | null {
  try {
    const raw = localStorage.getItem(LS_COMPLETED_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as CompletedPuzzle
    if (data.puzzleNumber === puzzleNumber) return data
    return null
  } catch {
    return null
  }
}

function saveCompletedPuzzle(data: CompletedPuzzle): void {
  try {
    localStorage.setItem(LS_COMPLETED_KEY, JSON.stringify(data))
    // Update streak
    const today = new Date().toISOString().slice(0, 10)
    const lastPlayed = localStorage.getItem(LS_LAST_PLAYED_KEY)
    const streak = parseInt(localStorage.getItem(LS_STREAK_KEY) ?? '0', 10)
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
    const newStreak = lastPlayed === yesterday ? streak + 1 : lastPlayed === today ? streak : 1
    localStorage.setItem(LS_STREAK_KEY, String(newStreak))
    localStorage.setItem(LS_LAST_PLAYED_KEY, today)
  } catch {
    // Ignore localStorage errors
  }
}

function loadStreak(): number {
  try {
    return parseInt(localStorage.getItem(LS_STREAK_KEY) ?? '0', 10)
  } catch {
    return 0
  }
}

interface GameStore extends GameState {
  streak: number
  completedToday: CompletedPuzzle | null
  // Actions
  startGame: () => void
  selectLetter: (tileId: string) => void
  deselectLetter: (tileId: string) => void
  clearCurrentWord: () => void
  submitWord: () => SubmitResult
  tickTimer: () => void
  endGame: () => void
  resetForToday: () => void
  setPercentile: (p: number) => void
}

export type SubmitResult =
  | { success: true; word: SubmittedWord }
  | { success: false; reason: 'too_short' | 'not_in_dictionary' | 'already_used' | 'cannot_form' }

const GAME_DURATION_SECONDS = 90

interface InitialData {
  state: GameState
  streak: number
  completedToday: CompletedPuzzle | null
}

function getInitialData(): InitialData {
  const puzzleNumber = getTodayPuzzleNumber()
  const completedToday = loadCompletedToday(puzzleNumber)
  return {
    state: {
      phase: completedToday ? 'results' : 'idle',
      puzzleNumber,
      tiles: generateTiles(puzzleNumber),
      currentWord: [],
      submittedWords: [],
      totalScore: completedToday?.score ?? 0,
      timeRemaining: GAME_DURATION_SECONDS,
      lastWordWasCombo: false,
      percentile: null,
    },
    streak: loadStreak(),
    completedToday,
  }
}

const { state: _initial, streak: _streak, completedToday: _completed } = getInitialData()

export const useGameStore = create<GameStore>((set, get) => ({
  ..._initial,
  streak: _streak,
  completedToday: _completed,

  startGame: () => {
    const puzzleNumber = getTodayPuzzleNumber()
    set({
      phase: 'playing',
      puzzleNumber,
      tiles: generateTiles(puzzleNumber),
      currentWord: [],
      submittedWords: [],
      totalScore: 0,
      timeRemaining: GAME_DURATION_SECONDS,
      lastWordWasCombo: false,
      percentile: null,
    })
  },

  selectLetter: (tileId: string) => {
    const { tiles, currentWord, phase } = get()
    if (phase !== 'playing') return
    const tile = tiles.find(t => t.id === tileId)
    if (!tile || tile.used || currentWord.includes(tileId)) return
    set({ currentWord: [...currentWord, tileId] })
  },

  deselectLetter: (tileId: string) => {
    const { currentWord } = get()
    // Remove this tile and all tiles selected after it
    const idx = currentWord.indexOf(tileId)
    if (idx === -1) return
    set({ currentWord: currentWord.slice(0, idx) })
  },

  clearCurrentWord: () => {
    set({ currentWord: [] })
  },

  submitWord: (): SubmitResult => {
    const { tiles, currentWord, submittedWords, totalScore, phase } = get()
    if (phase !== 'playing') return { success: false, reason: 'too_short' }

    const word = currentWord
      .map(id => tiles.find(t => t.id === id)?.letter ?? '')
      .join('')

    if (word.length < 3) {
      set({ currentWord: [] })
      return { success: false, reason: 'too_short' }
    }

    const alreadyUsed = submittedWords.some(w => w.word === word.toUpperCase())
    if (alreadyUsed) {
      set({ currentWord: [] })
      return { success: false, reason: 'already_used' }
    }

    if (!canFormFromTiles(word, tiles)) {
      set({ currentWord: [] })
      return { success: false, reason: 'cannot_form' }
    }

    if (!isValidWord(word)) {
      set({ currentWord: [] })
      return { success: false, reason: 'not_in_dictionary' }
    }

    const lastWord = submittedWords[submittedWords.length - 1]?.word
    const submittedWord = buildSubmittedWord(word, lastWord)
    const newTiles = markTilesUsed(word, tiles)

    set({
      tiles: newTiles,
      currentWord: [],
      submittedWords: [...submittedWords, submittedWord],
      totalScore: totalScore + submittedWord.score,
      lastWordWasCombo: submittedWord.isCombo,
    })

    return { success: true, word: submittedWord }
  },

  tickTimer: () => {
    const { timeRemaining, phase } = get()
    if (phase !== 'playing') return
    if (timeRemaining <= 1) {
      get().endGame()
    } else {
      set({ timeRemaining: timeRemaining - 1 })
    }
  },

  endGame: () => {
    const { totalScore, submittedWords, puzzleNumber } = get()
    const completed: CompletedPuzzle = {
      puzzleNumber,
      score: totalScore,
      wordCount: submittedWords.length,
    }
    saveCompletedPuzzle(completed)
    set({ phase: 'results', completedToday: completed, streak: loadStreak() })
  },

  resetForToday: () => {
    const { state, streak, completedToday } = getInitialData()
    set({ ...state, streak, completedToday })
  },

  setPercentile: (p: number) => {
    set({ percentile: p })
  },
}))
