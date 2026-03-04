/**
 * Count syllables in a word using a heuristic approach.
 * Based on the English pronunciation rule set.
 */
export function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, '')
  if (w.length <= 2) return 1

  // Exceptions
  const exceptions: Record<string, number> = {
    'the': 1, 'every': 3, 'area': 3, 'idea': 3,
    'real': 1, 'being': 2, 'create': 2, 'science': 2,
  }
  if (exceptions[w] !== undefined) return exceptions[w]

  let count = 0
  const vowels = 'aeiouy'
  let prevIsVowel = false

  for (let i = 0; i < w.length; i++) {
    const isVowel = vowels.includes(w[i])
    if (isVowel && !prevIsVowel) count++
    prevIsVowel = isVowel
  }

  // Silent e at the end
  if (w.endsWith('e') && !w.endsWith('le') && count > 1) count--

  // -ed ending that doesn't add syllable
  if (w.endsWith('ed') && w.length > 3 && !w.endsWith('ted') && !w.endsWith('ded')) {
    count--
  }

  return Math.max(1, count)
}

/**
 * Count total syllables in a text string.
 */
export function countTextSyllables(text: string): number {
  const words = text.split(/\s+/).filter(Boolean)
  return words.reduce((sum, word) => sum + countSyllables(word), 0)
}
