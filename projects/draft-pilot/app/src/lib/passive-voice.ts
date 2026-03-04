import { PASSIVE_AUXILIARIES } from './constants'
import type { SentenceInfo, PassiveVoiceMetrics } from '@/types/analysis'

/**
 * Detect passive voice in sentences.
 * Pattern: auxiliary (am/is/are/was/were/been/being/get/got) + past participle (-ed/-en/-t)
 *
 * This is a heuristic — not 100% accurate but catches most common patterns.
 */
export function detectPassiveVoice(sentences: SentenceInfo[]): PassiveVoiceMetrics {
  const passiveSentences: SentenceInfo[] = []

  for (const sentence of sentences) {
    if (isPassive(sentence.text)) {
      sentence.isPassive = true
      passiveSentences.push(sentence)
    }
  }

  const total = sentences.length
  const count = passiveSentences.length
  const percentage = total > 0 ? Math.round((count / total) * 100) : 0

  return {
    count,
    total,
    percentage,
    sentences: passiveSentences,
  }
}

function isPassive(text: string): boolean {
  const words = text.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/).filter(Boolean)

  for (let i = 0; i < words.length - 1; i++) {
    if (PASSIVE_AUXILIARIES.has(words[i])) {
      // Check if next word (or word after adverb) looks like a past participle
      for (let j = i + 1; j < Math.min(i + 4, words.length); j++) {
        const nextWord = words[j]
        if (isPastParticiple(nextWord)) return true
        // Allow adverbs between auxiliary and participle
        if (!isAdverbOrDeterminer(nextWord)) break
      }
    }
  }

  return false
}

function isPastParticiple(word: string): boolean {
  // Common -ed endings (regular past participles)
  if (word.endsWith('ed') && word.length > 3) return true
  // Common -en endings (irregular: taken, broken, given, written, etc.)
  if (word.endsWith('en') && word.length > 3) return true
  // Common -t endings (built, sent, kept, left, etc.)
  if (word.endsWith('ght') || word.endsWith('elt') || word.endsWith('ept') || word.endsWith('ent')) return true

  // Common irregular past participles
  const irregulars = new Set([
    'born', 'done', 'gone', 'known', 'made', 'paid', 'said',
    'seen', 'shown', 'told', 'won', 'found', 'held', 'led',
    'lost', 'read', 'run', 'set', 'shot', 'shut', 'sold',
    'stood', 'struck', 'sworn', 'torn', 'thrown', 'understood',
    'worn', 'wound', 'wrung',
  ])

  return irregulars.has(word)
}

function isAdverbOrDeterminer(word: string): boolean {
  const allowed = new Set([
    'not', 'never', 'always', 'often', 'also', 'just', 'still',
    'already', 'really', 'very', 'being', 'frequently', 'recently',
    'currently', 'previously', 'now', 'then',
  ])
  return allowed.has(word) || word.endsWith('ly')
}
