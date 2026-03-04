import { countTextSyllables } from './syllables'
import { SENTENCE_THRESHOLDS } from './constants'
import type { SentenceInfo, SentenceDifficulty } from '@/types/analysis'

/**
 * Split text into sentences with their positions in the original text.
 */
export function parseSentences(text: string): SentenceInfo[] {
  if (!text.trim()) return []

  const sentences: SentenceInfo[] = []
  // Match sentences ending with .!? or end of text
  const regex = /[^.!?]*[.!?]+|[^.!?]+$/g
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    const sentenceText = match[0].trim()
    if (!sentenceText) continue

    const words = sentenceText.split(/\s+/).filter(Boolean)
    const wordCount = words.length
    if (wordCount === 0) continue

    const syllableCount = countTextSyllables(sentenceText)
    const difficulty = getSentenceDifficulty(wordCount)

    sentences.push({
      text: sentenceText,
      start: match.index,
      end: match.index + match[0].length,
      wordCount,
      syllableCount,
      difficulty,
      isPassive: false, // set later by passive voice analyzer
    })
  }

  return sentences
}

function getSentenceDifficulty(wordCount: number): SentenceDifficulty {
  if (wordCount <= SENTENCE_THRESHOLDS.easy) return 'easy'
  if (wordCount <= SENTENCE_THRESHOLDS.moderate) return 'moderate'
  if (wordCount <= SENTENCE_THRESHOLDS.hard) return 'hard'
  return 'very-hard'
}
