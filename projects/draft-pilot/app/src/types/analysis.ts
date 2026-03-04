export type SentenceDifficulty = 'easy' | 'moderate' | 'hard' | 'very-hard'

export interface SentenceInfo {
  text: string
  start: number
  end: number
  wordCount: number
  syllableCount: number
  difficulty: SentenceDifficulty
  isPassive: boolean
}

export interface AnalysisResult {
  readability: ReadabilityMetrics
  sentences: SentenceInfo[]
  passiveVoice: PassiveVoiceMetrics
  adverbs: AdverbMetrics
  wordStats: WordStats
}

export interface ReadabilityMetrics {
  fleschKincaidGrade: number
  fleschReadingEase: number
  gradeLabel: string
  readingEaseLabel: string
}

export interface PassiveVoiceMetrics {
  count: number
  total: number
  percentage: number
  sentences: SentenceInfo[]
}

export interface AdverbMetrics {
  count: number
  words: { word: string; positions: number[] }[]
}

export interface WordStats {
  wordCount: number
  charCount: number
  sentenceCount: number
  paragraphCount: number
  avgSentenceLength: number
  avgWordLength: number
  readTimeMinutes: number
}
