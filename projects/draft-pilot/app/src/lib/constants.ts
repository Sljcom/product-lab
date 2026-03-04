export const APP_NAME = 'DraftPilot'

/** Words per minute for estimated read time */
export const WORDS_PER_MINUTE = 238

/** Sentence difficulty thresholds (word count) */
export const SENTENCE_THRESHOLDS = {
  easy: 14,
  moderate: 25,
  hard: 40,
} as const

/** Grade level labels */
export const GRADE_LABELS: Record<string, string> = {
  '0': 'Kindergarten',
  '1': '1st Grade',
  '2': '2nd Grade',
  '3': '3rd Grade',
  '4': '4th Grade',
  '5': '5th Grade',
  '6': '6th Grade',
  '7': '7th Grade',
  '8': '8th Grade',
  '9': '9th Grade',
  '10': '10th Grade',
  '11': '11th Grade',
  '12': '12th Grade',
  '13': 'College',
  '14': 'College',
  '15': 'College+',
  '16': 'Graduate',
}

/** Reading ease labels (Flesch scale) */
export function getReadingEaseLabel(score: number): string {
  if (score >= 90) return 'Very Easy'
  if (score >= 80) return 'Easy'
  if (score >= 70) return 'Fairly Easy'
  if (score >= 60) return 'Standard'
  if (score >= 50) return 'Fairly Difficult'
  if (score >= 30) return 'Difficult'
  return 'Very Difficult'
}

export function getGradeLabel(grade: number): string {
  const rounded = Math.round(Math.max(0, Math.min(grade, 16)))
  return GRADE_LABELS[String(rounded)] ?? `Grade ${rounded}`
}

/** Common words to exclude from repetition analysis */
export const COMMON_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'is', 'was', 'are', 'were', 'be', 'been',
  'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'could', 'should', 'may', 'might', 'can', 'shall', 'it', 'its',
  'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'we',
  'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his',
  'our', 'their', 'not', 'no', 'so', 'if', 'as', 'up', 'out',
  'about', 'than', 'then', 'just', 'also', 'very', 'all', 'any',
  'each', 'which', 'what', 'who', 'when', 'where', 'how', 'there',
])

/** Passive voice auxiliary verbs */
export const PASSIVE_AUXILIARIES = new Set([
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'get', 'gets', 'got', 'gotten', 'getting',
])

/** Common adverbs (beyond -ly detection) */
export const COMMON_ADVERBS = new Set([
  'very', 'really', 'quite', 'rather', 'somewhat', 'extremely',
  'absolutely', 'almost', 'always', 'never', 'often', 'sometimes',
  'usually', 'already', 'just', 'still', 'even', 'also', 'too',
  'perhaps', 'probably', 'actually', 'basically', 'definitely',
  'certainly', 'obviously', 'clearly', 'literally', 'simply',
])
