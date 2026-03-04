import {
  POINTS_PER_LINE,
  COMBO_MULTIPLIER,
  LEVEL_LINES,
  GARBAGE_PER_LINE,
  COMBO_GARBAGE_BONUS,
} from "./constants.js";

export interface ClearResult {
  points: number;
  newCombo: number;
  garbageToSend: number;
  newLevel: number;
  newTotalLines: number;
}

export function calculateClearResult(
  linesCleared: number,
  currentCombo: number,
  currentLevel: number,
  totalLinesCleared: number
): ClearResult {
  if (linesCleared === 0) {
    return {
      points: 0,
      newCombo: 0, // combo resets on no clear
      garbageToSend: 0,
      newLevel: currentLevel,
      newTotalLines: totalLinesCleared,
    };
  }

  // Combo increases with consecutive clears
  const newCombo = currentCombo + 1;

  // Points: base points * level * combo multiplier
  const comboMultiplier = 1 + (newCombo - 1) * COMBO_MULTIPLIER;
  const basePoints = linesCleared * POINTS_PER_LINE;
  const points = Math.floor(basePoints * currentLevel * comboMultiplier);

  // Garbage to send to opponent
  const baseGarbage = GARBAGE_PER_LINE[linesCleared] ?? Math.max(0, linesCleared - 1);
  const comboBonus = newCombo > 1 ? (newCombo - 1) * COMBO_GARBAGE_BONUS : 0;
  const garbageToSend = baseGarbage + comboBonus;

  // Level progression
  const newTotalLines = totalLinesCleared + linesCleared;
  const newLevel = Math.floor(newTotalLines / LEVEL_LINES) + 1;

  return {
    points,
    newCombo,
    garbageToSend,
    newLevel,
    newTotalLines,
  };
}

export function getDropInterval(level: number): number {
  // Each level speeds up by 15%: 1000ms → 850ms → 722ms → ...
  const interval = 1000 * Math.pow(0.85, level - 1);
  return Math.max(50, Math.floor(interval)); // minimum 50ms
}

export function calculateEloChange(
  playerRating: number,
  opponentRating: number,
  won: boolean,
  kFactor: number = 32
): number {
  const expected = 1 / (1 + Math.pow(10, (opponentRating - playerRating) / 400));
  const actual = won ? 1 : 0;
  return Math.round(kFactor * (actual - expected));
}
