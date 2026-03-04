/**
 * WPM Calculation Utilities
 * Standard: WPM = (correct characters / 5) / elapsed minutes
 * "Characters" counts all chars including spaces and punctuation
 */

export function calculateWPM(correctChars: number, elapsedMs: number): number {
  if (elapsedMs === 0) return 0;
  const minutes = elapsedMs / 60000;
  const words = correctChars / 5;
  return Math.round(words / minutes);
}

export function calculateAccuracy(
  totalKeystrokes: number,
  correctKeystrokes: number,
): number {
  if (totalKeystrokes === 0) return 100;
  return Math.round((correctKeystrokes / totalKeystrokes) * 100 * 10) / 10;
}

/** Build an array of CharState for a text, given current typed input */
export function buildCharStates(
  text: string,
  input: string,
): Array<'upcoming' | 'correct' | 'incorrect' | 'current'> {
  return text.split('').map((_, i) => {
    if (i > input.length) return 'upcoming';
    if (i === input.length) return 'current';
    if (input[i] === text[i]) return 'correct';
    return 'incorrect';
  });
}
