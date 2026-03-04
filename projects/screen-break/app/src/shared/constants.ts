import type { UserSettings, Exercise } from "./types.ts";

export const DEFAULT_SETTINGS: UserSettings = {
  breakInterval: 20,
  focusDuration: 25,
  blockedSites: [],
  categoryOverrides: {},
  theme: "system",
  notificationsEnabled: true,
  dataRetentionDays: 90,
};

export const MAX_FREE_BLOCKED_SITES = 5;
export const FLUSH_INTERVAL_MS = 30_000;
export const BREAK_ALARM_NAME = "screen-break-reminder";
export const FOCUS_ALARM_NAME = "screen-break-focus-end";

export const CATEGORY_COLORS: Record<string, string> = {
  work: "var(--color-cat-work)",
  social: "var(--color-cat-social)",
  entertainment: "var(--color-cat-entertainment)",
  news: "var(--color-cat-news)",
  shopping: "var(--color-cat-shopping)",
  other: "var(--color-cat-other)",
};

export const CATEGORY_LABELS: Record<string, string> = {
  work: "Work",
  social: "Social",
  entertainment: "Entertainment",
  news: "News",
  shopping: "Shopping",
  other: "Other",
};

export const FREE_EXERCISES: Exercise[] = [
  {
    id: "eye-rest",
    title: "20-20-20 Eye Rest",
    instruction:
      "Look at something 20 feet away for 20 seconds. Blink slowly a few times.",
    durationSeconds: 20,
    category: "eyes",
  },
  {
    id: "neck-roll",
    title: "Gentle Neck Roll",
    instruction:
      "Slowly roll your head in a circle — chin to chest, ear to shoulder, back, other shoulder. Do 3 circles each way.",
    durationSeconds: 30,
    category: "neck",
  },
  {
    id: "shoulder-stretch",
    title: "Shoulder & Arm Stretch",
    instruction:
      "Interlace your fingers, push your palms toward the ceiling, and stretch your arms overhead. Hold for 15 seconds. Release and roll your shoulders back 5 times.",
    durationSeconds: 20,
    category: "shoulders",
  },
];
