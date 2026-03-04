import type { SleepLog } from "@/types/sleep-log";
import type { SleepScore } from "@/types/insight";
import { getSleepDuration } from "@/lib/utils/dates";

/** Ideal sleep duration range in minutes (7 to 9 hours). */
const IDEAL_MIN_MINUTES = 420;
const IDEAL_MAX_MINUTES = 540;

/** Weight of each component in the overall score. */
const QUALITY_WEIGHT = 0.40;
const DURATION_WEIGHT = 0.35;
const CONSISTENCY_WEIGHT = 0.25;

/**
 * Clamp a value to the [0, 100] range.
 */
function clamp0to100(value: number): number {
  return Math.max(0, Math.min(100, value));
}

/**
 * Compute the quality component (0-100).
 *
 * Directly derived from the sleepQuality field, which is on a 1-10 scale.
 * Linearly scaled to 0-100.
 */
function computeQualityComponent(sleepQuality: number): number {
  return clamp0to100((sleepQuality / 10) * 100);
}

/**
 * Compute the duration component (0-100).
 *
 * 7-9 hours of sleep scores a perfect 100. Sleeping less or more than
 * the ideal range reduces the score proportionally:
 *
 * - Under 7h: scales linearly from 0 (at 0 min) to 100 (at 420 min)
 * - Over 9h: loses 50 points per extra 2 hours (120 min), floor at 0
 */
function computeDurationComponent(bedtime: string, wakeTime: string): number {
  const durationMinutes = getSleepDuration(bedtime, wakeTime);

  if (durationMinutes >= IDEAL_MIN_MINUTES && durationMinutes <= IDEAL_MAX_MINUTES) {
    return 100;
  }

  if (durationMinutes < IDEAL_MIN_MINUTES) {
    // Linear scale from 0 to 100 across the 0-420 min range
    return clamp0to100((durationMinutes / IDEAL_MIN_MINUTES) * 100);
  }

  // Over 9 hours: penalty increases with excess
  const excessMinutes = durationMinutes - IDEAL_MAX_MINUTES;
  return clamp0to100(100 - (excessMinutes / 120) * 50);
}

/**
 * Compute the consistency component (0-100).
 *
 * Based on two factors:
 * - Restedness score (on 1-10 scale, contributes 60% of this component)
 * - Wake-ups count (fewer is better, contributes 40% of this component)
 *
 * The wake-up penalty is:
 * - 0 wake-ups = 100
 * - 1 wake-up  = 80
 * - 2 wake-ups = 60
 * - 3+         = scaled down further, floor at 0
 */
function computeConsistencyComponent(
  restedness: number,
  wakeUps: number
): number {
  // Restedness portion: 1-10 scaled to 0-100
  const restednessScore = clamp0to100((restedness / 10) * 100);

  // Wake-ups portion: each wake-up costs 20 points from a base of 100
  const wakeUpScore = clamp0to100(100 - wakeUps * 20);

  // Blend: 60% restedness, 40% wake-ups
  return restednessScore * 0.6 + wakeUpScore * 0.4;
}

/**
 * Compute a composite sleep score (0-100) for a single sleep log entry.
 *
 * The overall score is a weighted average of three components:
 * - **Quality** (40%): derived directly from the user's sleepQuality rating
 * - **Duration** (35%): how close sleep duration is to the ideal 7-9 hour range
 * - **Consistency** (25%): based on restedness and number of wake-ups
 */
export function computeSleepScore(log: SleepLog): SleepScore {
  const qualityComponent = computeQualityComponent(log.sleepQuality);
  const durationComponent = computeDurationComponent(log.bedtime, log.wakeTime);
  const consistencyComponent = computeConsistencyComponent(
    log.restedness,
    log.wakeUps
  );

  const overall =
    qualityComponent * QUALITY_WEIGHT +
    durationComponent * DURATION_WEIGHT +
    consistencyComponent * CONSISTENCY_WEIGHT;

  return {
    overall: Math.round(overall),
    qualityComponent: Math.round(qualityComponent),
    durationComponent: Math.round(durationComponent),
    consistencyComponent: Math.round(consistencyComponent),
  };
}
