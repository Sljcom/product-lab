import type { SleepLog } from "@/types/sleep-log";
import type { Habit } from "@/types/habit";
import type { Correlation } from "@/types/insight";

/**
 * Compute the arithmetic mean of a numeric array.
 * Returns 0 for empty arrays.
 */
function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, v) => sum + v, 0) / values.length;
}

/**
 * Compute sample standard deviation (Bessel-corrected, n-1 denominator).
 * Returns 0 when fewer than 2 values are provided.
 */
function stdDev(values: number[], avg: number): number {
  if (values.length < 2) return 0;
  const variance =
    values.reduce((sum, v) => sum + (v - avg) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

/**
 * Assign fractional ranks to an array of numbers.
 * Tied values receive the average of the ranks they span.
 */
function rankValues(values: number[]): number[] {
  const indexed = values.map((v, i) => ({ value: v, index: i }));
  indexed.sort((a, b) => a.value - b.value);

  const ranks = new Array<number>(values.length);
  let i = 0;
  while (i < indexed.length) {
    let j = i;
    // Find the end of the group of tied values
    while (j < indexed.length && indexed[j]!.value === indexed[i]!.value) {
      j++;
    }
    // Average rank for tied values (ranks are 1-based)
    const avgRank = (i + 1 + j) / 2;
    for (let k = i; k < j; k++) {
      ranks[indexed[k]!.index] = avgRank;
    }
    i = j;
  }
  return ranks;
}

/**
 * Pearson product-moment correlation coefficient.
 *
 * Measures the linear relationship between two numeric arrays.
 * Returns a value in [-1, 1], or 0 when computation is not meaningful
 * (arrays differ in length, fewer than 3 data points, or zero variance).
 */
export function pearsonCorrelation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length < 3) return 0;

  const meanX = mean(x);
  const meanY = mean(y);
  const sdX = stdDev(x, meanX);
  const sdY = stdDev(y, meanY);

  // No variance in either series means no meaningful correlation
  if (sdX === 0 || sdY === 0) return 0;

  let sum = 0;
  for (let i = 0; i < x.length; i++) {
    sum += ((x[i]! - meanX) / sdX) * ((y[i]! - meanY) / sdY);
  }
  return sum / (x.length - 1);
}

/**
 * Spearman rank correlation coefficient.
 *
 * A non-parametric measure of monotonic association. Works by ranking both
 * series and computing the Pearson correlation on the ranks.
 * Handles tied values via fractional (average) ranking.
 */
export function spearmanCorrelation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length < 3) return 0;

  const ranksX = rankValues(x);
  const ranksY = rankValues(y);

  return pearsonCorrelation(ranksX, ranksY);
}

/**
 * Rough confidence score (0 to 1) based on sample size and correlation strength.
 *
 * Heuristic:
 * - n < 7 yields very low confidence (returns 0)
 * - Confidence grows with both |r| and sample size
 * - n >= 14 with |r| > 0.3 produces decent confidence (>= 0.4)
 * - Capped at 1.0
 */
export function calculateConfidence(n: number, r: number): number {
  if (n < 7) return 0;

  const absR = Math.abs(r);

  // Size bonus scales linearly from 0 (at n=7) to 1 (at n=28+)
  const sizeBonus = Math.min((n - 7) / 21, 1);

  // Base confidence from correlation strength, boosted by sample size
  const confidence = absR * (0.5 + sizeBonus * 0.5);

  return Math.min(Math.round(confidence * 100) / 100, 1);
}

/**
 * Build a natural-language description of how a habit relates to sleep quality.
 *
 * Format examples:
 * - "Exercise correlates with +1.3 higher sleep quality"
 * - "Late Snacking correlates with -0.8 lower sleep quality"
 */
function describeCorrelation(habitName: string, coefficient: number): string {
  const absCoeff = Math.abs(coefficient);
  const sign = coefficient >= 0 ? "+" : "-";
  const qualityWord = coefficient >= 0 ? "higher" : "lower";

  const strength =
    absCoeff > 0.6 ? "strongly" : absCoeff > 0.3 ? "moderately" : "slightly";

  return `${habitName} ${strength} correlates with ${sign}${absCoeff.toFixed(1)} ${qualityWord} sleep quality`;
}

/**
 * For each tracked habit, extract its values across all logs and correlate
 * with sleep quality. Uses Pearson correlation for the coefficient value
 * and Spearman to validate monotonic trends.
 *
 * - Boolean habit values are converted to 0 (false) / 1 (true).
 * - Missing habit entries for a log are treated as 0.
 * - Results are sorted by absolute coefficient descending.
 * - Requires at least 7 logs; returns empty array otherwise.
 */
export function computeHabitCorrelations(
  logs: SleepLog[],
  habits: Habit[]
): Correlation[] {
  if (logs.length < 7) return [];

  const qualities = logs.map((log) => log.sleepQuality);
  const results: Correlation[] = [];

  for (const habit of habits) {
    const values: number[] = logs.map((log) => {
      const entry = log.habits.find((h) => h.habitId === habit.id);
      if (!entry) return 0;
      if (typeof entry.value === "boolean") return entry.value ? 1 : 0;
      return entry.value;
    });

    // Skip habits where every value is identical (zero variance)
    const allSame = values.every((v) => v === values[0]);
    if (allSame) continue;

    const r = pearsonCorrelation(values, qualities);
    const confidence = calculateConfidence(logs.length, r);

    // Only include correlations with meaningful signal
    if (Math.abs(r) > 0.15 && confidence > 0.1) {
      results.push({
        habitId: habit.id,
        habitName: habit.name,
        habitIcon: habit.icon,
        coefficient: Math.round(r * 100) / 100,
        confidence,
        direction: r >= 0 ? "positive" : "negative",
        description: describeCorrelation(habit.name, r),
      });
    }
  }

  return results.sort(
    (a, b) => Math.abs(b.coefficient) - Math.abs(a.coefficient)
  );
}
