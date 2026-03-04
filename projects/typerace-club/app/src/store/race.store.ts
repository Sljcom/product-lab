import { create } from 'zustand'
import type { RaceStatus, RaceText, RacerProgress, RaceResult } from '@/types/race.types'

interface RaceState {
  status: RaceStatus
  text: RaceText | null
  typedText: string
  currentIndex: number
  correctCount: number
  errorCount: number
  startTime: number | null
  endTime: number | null
  wpm: number
  accuracy: number
  racers: RacerProgress[]
  result: RaceResult | null

  // Actions
  loadText: (text: RaceText) => void
  startCountdown: () => void
  startRace: () => void
  typeChar: (char: string) => void
  deleteChar: () => void
  finishRace: (result: RaceResult) => void
  updateRacers: (racers: RacerProgress[]) => void
  reset: () => void
}

const initialState = {
  status: 'idle' as RaceStatus,
  text: null,
  typedText: '',
  currentIndex: 0,
  correctCount: 0,
  errorCount: 0,
  startTime: null,
  endTime: null,
  wpm: 0,
  accuracy: 100,
  racers: [],
  result: null,
}

export const useRaceStore = create<RaceState>((set, get) => ({
  ...initialState,

  loadText: (text) => set({ ...initialState, text, status: 'idle' }),

  startCountdown: () => set({ status: 'countdown' }),

  startRace: () => set({ status: 'racing', startTime: Date.now() }),

  typeChar: (char) => {
    const { text, currentIndex, correctCount, errorCount, startTime, typedText } = get()
    if (!text || get().status !== 'racing') return

    const expected = text.text[currentIndex]
    const isCorrect = char === expected
    const newIndex = currentIndex + 1
    const newCorrectCount = isCorrect ? correctCount + 1 : correctCount
    const newErrorCount = isCorrect ? errorCount : errorCount + 1

    const elapsed = startTime ? Date.now() - startTime : 0
    const wpm = elapsed > 0 ? Math.round((newCorrectCount / 5) / (elapsed / 60000)) : 0
    const total = newIndex
    const accuracy = total > 0 ? Math.round((newCorrectCount / total) * 100) : 100

    set({
      typedText: typedText + char,
      currentIndex: newIndex,
      correctCount: newCorrectCount,
      errorCount: newErrorCount,
      wpm,
      accuracy,
    })
  },

  deleteChar: () => {
    const { currentIndex, typedText, correctCount, text } = get()
    if (currentIndex === 0 || !text) return

    const prevChar = typedText[currentIndex - 1] ?? ''
    const expected = text.text[currentIndex - 1] ?? ''
    const wasCorrect = prevChar === expected

    set({
      typedText: typedText.slice(0, -1),
      currentIndex: currentIndex - 1,
      correctCount: wasCorrect ? correctCount - 1 : correctCount,
    })
  },

  finishRace: (result) => set({ status: 'finished', endTime: Date.now(), result }),

  updateRacers: (racers) => set({ racers }),

  reset: () => set(initialState),
}))
