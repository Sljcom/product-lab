import { XP_PER_LEVEL, MAX_LEVEL } from "./constants";

export function getLevelFromXP(xp: number): number {
  return Math.min(MAX_LEVEL, Math.floor(xp / XP_PER_LEVEL) + 1);
}

export function getXPProgressInLevel(xp: number): { current: number; needed: number; percentage: number } {
  const currentXPInLevel = xp % XP_PER_LEVEL;
  return {
    current: currentXPInLevel,
    needed: XP_PER_LEVEL,
    percentage: Math.round((currentXPInLevel / XP_PER_LEVEL) * 100),
  };
}

export function didLevelUp(previousXP: number, newXP: number): boolean {
  return getLevelFromXP(newXP) > getLevelFromXP(previousXP);
}
