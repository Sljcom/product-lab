/** Format a number with commas */
export function formatScore(score: number): string {
  return score.toLocaleString();
}

/** Format accuracy to 1 decimal place */
export function formatAccuracy(accuracy: number): string {
  return `${accuracy.toFixed(1)}%`;
}

/** Generate a random seed */
export function randomSeed(): number {
  return Math.floor(Math.random() * 9000000) + 1000000;
}

/** Format seed as a hash-prefixed string */
export function formatSeed(seed: number): string {
  return `#${seed}`;
}

/** Format seconds as M:SS */
export function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}
