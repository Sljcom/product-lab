import { analyzeReadability } from './readability'
import { parseSentences } from './sentences'
import { detectPassiveVoice } from './passive-voice'
import { detectAdverbs } from './adverbs'
import { analyzeWordStats } from './word-stats'
import type { AnalysisResult } from '@/types/analysis'

/**
 * Run the full analysis pipeline on a text string.
 * All processing is synchronous and runs entirely in the browser.
 */
export function analyzeText(text: string): AnalysisResult {
  const plainText = text.trim()

  if (!plainText) {
    return emptyResult()
  }

  const sentences = parseSentences(plainText)
  const readability = analyzeReadability(plainText)
  const passiveVoice = detectPassiveVoice(sentences)
  const adverbs = detectAdverbs(plainText)
  const wordStats = analyzeWordStats(plainText)

  return {
    readability,
    sentences,
    passiveVoice,
    adverbs,
    wordStats,
  }
}

function emptyResult(): AnalysisResult {
  return {
    readability: {
      fleschKincaidGrade: 0,
      fleschReadingEase: 100,
      gradeLabel: '-',
      readingEaseLabel: '-',
    },
    sentences: [],
    passiveVoice: {
      count: 0,
      total: 0,
      percentage: 0,
      sentences: [],
    },
    adverbs: {
      count: 0,
      words: [],
    },
    wordStats: {
      wordCount: 0,
      charCount: 0,
      sentenceCount: 0,
      paragraphCount: 0,
      avgSentenceLength: 0,
      avgWordLength: 0,
      readTimeMinutes: 0,
    },
  }
}
