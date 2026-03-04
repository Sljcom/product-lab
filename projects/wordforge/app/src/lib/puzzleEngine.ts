// WordForge puzzle engine
// Generates deterministic puzzles based on puzzle number (day index)
// and validates word submissions

import type { LetterTile, SubmittedWord } from '@/types/game'

// Seeded pseudo-random number generator (mulberry32)
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Balanced letter distribution (weighted toward common letters)
const LETTER_POOL = (
  'EEEEEEEEEEEEAAAAAAAAIIIIIIIIOOOOOOOOUNNNNNNRRRRRR' +
  'SSSSSSTTTTTTLLLLDDDDCCCCMMMMPPPPFFFFGGGGBBBBWWWW' +
  'YYYVVVKKKJJXXQQZZ'
).split('')

// Generate tiles for a given puzzle number
export function generateTiles(puzzleNumber: number): LetterTile[] {
  const rng = mulberry32(puzzleNumber * 137 + 42)

  // Ensure at least 2 vowels in the 12 tiles
  const tiles: LetterTile[] = []
  const pool = [...LETTER_POOL]

  // Pick 12 letters from weighted pool
  for (let i = 0; i < 12; i++) {
    const idx = Math.floor(rng() * pool.length)
    tiles.push({
      id: `tile-${i}`,
      letter: pool[idx],
      used: false,
    })
    // Don't remove letter from pool — replacement sampling
  }

  // Guarantee at least 2 vowels
  const vowels = 'AEIOU'
  const vowelCount = tiles.filter(t => vowels.includes(t.letter)).length
  if (vowelCount < 2) {
    for (let i = 0; i < 2 - vowelCount; i++) {
      const vowel = 'AEIOU'[Math.floor(rng() * 5)]
      const nonVowelIdx = tiles.findIndex(t => !vowels.includes(t.letter))
      if (nonVowelIdx >= 0) {
        tiles[nonVowelIdx] = { ...tiles[nonVowelIdx], letter: vowel }
      }
    }
  }

  return tiles
}

// Get today's puzzle number (day offset from epoch)
export function getTodayPuzzleNumber(): number {
  const start = new Date('2026-02-17').getTime()
  const now = new Date()
  // Use UTC date to ensure same puzzle globally
  const todayUTC = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  return Math.floor((todayUTC - start) / (1000 * 60 * 60 * 24)) + 1
}

// Score a word based on length
export function scoreWord(word: string, isCombo: boolean): number {
  const base =
    word.length <= 2 ? 0 :
    word.length === 3 ? 100 :
    word.length === 4 ? 200 :
    word.length === 5 ? 400 :
    word.length === 6 ? 800 :
    1600 // 7+ letters

  return isCombo ? Math.floor(base * 1.5) : base
}

// Check if a word can be formed from available (non-used) tiles
export function canFormFromTiles(word: string, tiles: LetterTile[]): boolean {
  const available = tiles.filter(t => !t.used).map(t => t.letter)
  const letterCount: Record<string, number> = {}

  for (const letter of available) {
    letterCount[letter] = (letterCount[letter] ?? 0) + 1
  }

  for (const letter of word.toUpperCase()) {
    if (!letterCount[letter] || letterCount[letter] === 0) return false
    letterCount[letter]--
  }

  return true
}

// Check if new word is a combo (shares letters with last submitted word)
export function isComboWord(
  newWord: string,
  lastWord: string | undefined,
): boolean {
  if (!lastWord) return false
  const newLetters = new Set(newWord.toUpperCase())
  const lastLetters = new Set(lastWord.toUpperCase())
  for (const letter of newLetters) {
    if (lastLetters.has(letter)) return true
  }
  return false
}

// Mark tiles as used (for the given word's letters)
export function markTilesUsed(
  word: string,
  tiles: LetterTile[],
): LetterTile[] {
  const remaining = [...tiles]
  for (const letter of word.toUpperCase()) {
    const tileIdx = remaining.findIndex(
      t => !t.used && t.letter === letter
    )
    if (tileIdx >= 0) {
      remaining[tileIdx] = { ...remaining[tileIdx], used: true }
    }
  }
  return remaining
}

// Build a SubmittedWord record
export function buildSubmittedWord(
  word: string,
  lastWord: string | undefined,
): SubmittedWord {
  const isCombo = isComboWord(word, lastWord)
  const comboMultiplier = isCombo ? 1.5 : 1.0
  const score = scoreWord(word, isCombo)
  return { word: word.toUpperCase(), score, isCombo, comboMultiplier }
}
