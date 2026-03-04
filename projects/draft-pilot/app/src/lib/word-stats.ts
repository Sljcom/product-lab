import { WORDS_PER_MINUTE } from './constants'
import type { WordStats } from '@/types/analysis'

export function analyzeWordStats(text: string): WordStats {
  if (!text.trim()) {
    return {
      wordCount: 0,
      charCount: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      avgSentenceLength: 0,
      avgWordLength: 0,
      readTimeMinutes: 0,
    }
  }

  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const charCount = text.replace(/\s/g, '').length
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0)
  const sentenceCount = sentences.length
  const paragraphs = text.split(/\n\s*\n/).filter((p) => p.trim().length > 0)
  const paragraphCount = Math.max(paragraphs.length, 1)

  const avgSentenceLength = sentenceCount > 0
    ? Math.round((wordCount / sentenceCount) * 10) / 10
    : 0

  const avgWordLength = wordCount > 0
    ? Math.round((charCount / wordCount) * 10) / 10
    : 0

  const readTimeMinutes = Math.max(0.1, Math.round((wordCount / WORDS_PER_MINUTE) * 10) / 10)

  return {
    wordCount,
    charCount,
    sentenceCount,
    paragraphCount,
    avgSentenceLength,
    avgWordLength,
    readTimeMinutes: wordCount > 0 ? readTimeMinutes : 0,
  }
}
