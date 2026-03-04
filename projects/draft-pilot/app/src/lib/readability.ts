import { countTextSyllables } from './syllables'
import { getGradeLabel, getReadingEaseLabel } from './constants'
import type { ReadabilityMetrics } from '@/types/analysis'

/**
 * Flesch-Kincaid Grade Level.
 * Formula: 0.39 * (words/sentences) + 11.8 * (syllables/words) - 15.59
 */
function fleschKincaidGrade(words: number, sentences: number, syllables: number): number {
  if (sentences === 0 || words === 0) return 0
  return 0.39 * (words / sentences) + 11.8 * (syllables / words) - 15.59
}

/**
 * Flesch Reading Ease Score.
 * Formula: 206.835 - 1.015 * (words/sentences) - 84.6 * (syllables/words)
 * Higher = easier to read. 60-70 is "standard".
 */
function fleschReadingEase(words: number, sentences: number, syllables: number): number {
  if (sentences === 0 || words === 0) return 100
  return 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words)
}

export function analyzeReadability(text: string): ReadabilityMetrics {
  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = words.length
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0)
  const sentenceCount = Math.max(sentences.length, 1)
  const syllables = countTextSyllables(text)

  const grade = Math.max(0, fleschKincaidGrade(wordCount, sentenceCount, syllables))
  const ease = Math.max(0, Math.min(100, fleschReadingEase(wordCount, sentenceCount, syllables)))

  return {
    fleschKincaidGrade: Math.round(grade * 10) / 10,
    fleschReadingEase: Math.round(ease * 10) / 10,
    gradeLabel: getGradeLabel(grade),
    readingEaseLabel: getReadingEaseLabel(ease),
  }
}
