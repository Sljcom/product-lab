export type XPSource =
  | "card_viewed"
  | "quiz_correct"
  | "quiz_incorrect"
  | "session_complete"
  | "sprint_complete";

export interface XPEvent {
  source: XPSource;
  amount: number;
}

export const XP_AMOUNTS: Record<XPSource, number> = {
  card_viewed: 5,
  quiz_correct: 10,
  quiz_incorrect: 2,
  session_complete: 20,
  sprint_complete: 100,
};

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  sprint_id?: string;
  earned_at?: string;
}

export interface StreakData {
  current: number;
  longest: number;
  lastSessionDate: string | null;
  freezesAvailable: number;
}

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 450, 700, 1000, 1400, 1900, 2500, 3200, 4000, 5000, 6200, 7600,
  9200, 11000, 13000, 15500, 18500, 22000, 26000, 30500, 35500, 41000, 47000,
  53500, 60500, 68000, 76000, 84500, 93500, 103000, 113000, 123500, 134500,
  146000, 158000, 170500, 183500, 197000, 211000, 225500, 240500, 256000,
  272000, 288500, 305500, 323000, 341000, 359500,
] as const;

export function getLevelFromXP(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    const threshold = LEVEL_THRESHOLDS[i];
    if (threshold !== undefined && xp >= threshold) {
      return i + 1;
    }
  }
  return 1;
}

export function getXPForNextLevel(xp: number): {
  currentLevelXP: number;
  nextLevelXP: number;
  progress: number;
} {
  const level = getLevelFromXP(xp);
  const currentLevelXP = LEVEL_THRESHOLDS[level - 1] ?? 0;
  const nextLevelXP = LEVEL_THRESHOLDS[level] ?? currentLevelXP + 1000;
  const progress = (xp - currentLevelXP) / (nextLevelXP - currentLevelXP);
  return { currentLevelXP, nextLevelXP, progress: Math.min(progress, 1) };
}
