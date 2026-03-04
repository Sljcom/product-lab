import { COMMON_ADVERBS } from './constants'
import type { AdverbMetrics } from '@/types/analysis'

/**
 * Detect adverbs in text.
 * Finds -ly words and common adverbs from the known list.
 */
export function detectAdverbs(text: string): AdverbMetrics {
  const wordMap = new Map<string, number[]>()
  const words = text.split(/\s+/)

  let position = 0
  for (const raw of words) {
    const word = raw.toLowerCase().replace(/[^a-z]/g, '')
    if (word && isAdverb(word)) {
      const existing = wordMap.get(word) ?? []
      existing.push(position)
      wordMap.set(word, existing)
    }
    position += raw.length + 1
  }

  const adverbWords = Array.from(wordMap.entries())
    .map(([word, positions]) => ({ word, positions }))
    .sort((a, b) => b.positions.length - a.positions.length)

  return {
    count: adverbWords.reduce((sum, w) => sum + w.positions.length, 0),
    words: adverbWords,
  }
}

function isAdverb(word: string): boolean {
  // Known common adverbs
  if (COMMON_ADVERBS.has(word)) return true

  // -ly words (with exclusions for non-adverbs ending in -ly)
  if (word.endsWith('ly') && word.length > 3) {
    const nonAdverbs = new Set([
      'family', 'only', 'early', 'likely', 'lonely', 'friendly',
      'ugly', 'holy', 'daily', 'belly', 'fly', 'reply', 'supply',
      'apply', 'rally', 'bully', 'tally', 'ally', 'jelly', 'folly',
      'fully', 'truly', 'wholly', 'duly',
    ])
    return !nonAdverbs.has(word)
  }

  return false
}
