import type { Difficulty, DifficultyConfig } from "@/types/game.ts";

export const ROUTES = {
  home: "/",
  play: "/play",
  playWithSeed: (seed: number) => `/play/${seed}`,
  leaderboard: "/leaderboard",
  privacy: "/privacy",
} as const;

export const DIFFICULTY_CONFIGS: Record<Difficulty, DifficultyConfig> = {
  easy: {
    lanes: 2,
    bpmMin: 80,
    bpmMax: 100,
    noteDensity: 0.3,
    subdivisions: 4,
    polyrhythms: false,
    offBeats: false,
    levelDuration: 60,
  },
  medium: {
    lanes: 4,
    bpmMin: 100,
    bpmMax: 140,
    noteDensity: 0.4,
    subdivisions: 8,
    polyrhythms: false,
    offBeats: true,
    levelDuration: 75,
  },
  hard: {
    lanes: 4,
    bpmMin: 140,
    bpmMax: 180,
    noteDensity: 0.5,
    subdivisions: 16,
    polyrhythms: true,
    offBeats: true,
    levelDuration: 90,
  },
} as const;

export const SCORING = {
  perfect: { window: 30, points: 100, label: "PERFECT" },
  great: { window: 60, points: 75, label: "GREAT" },
  good: { window: 100, points: 50, label: "GOOD" },
  miss: { window: Infinity, points: 0, label: "MISS" },
} as const;

export const MAX_COMBO_MULTIPLIER = 4;

export const GRADE_THRESHOLDS = {
  S: 95,
  A: 85,
  B: 75,
  C: 65,
} as const;

export const LANE_COLORS = [
  "var(--color-cyan-beat)",
  "var(--color-magenta-pulse)",
  "var(--color-solar-flare)",
  "var(--color-violet-wave)",
] as const;

export const LANE_KEYS = ["d", "f", "j", "k"] as const;

export const COUNTDOWN_DURATION = 3;
