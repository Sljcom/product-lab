export const MAX_FREE_HABITS = 5;
export const GRACE_DAY_LIMIT = 4;
export const GRACE_DAY_RETROACTIVE_DAYS = 3;
export const CONSISTENCY_WINDOW_DAYS = 30;
export const DB_NAME = "nudgehabit-db";
export const DB_VERSION = 1;

export const HABIT_COLORS = [
  "#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#ef4444",
  "#f97316", "#eab308", "#22c55e", "#14b8a6", "#06b6d4", "#3b82f6",
] as const;

export const SUGGESTED_HABITS = [
  { name: "Drink water", emoji: "\u{1F4A7}", color: "#06b6d4" },
  { name: "Exercise", emoji: "\u{1F3C3}", color: "#22c55e" },
  { name: "Read", emoji: "\u{1F4D6}", color: "#8b5cf6" },
  { name: "Meditate", emoji: "\u{1F9D8}", color: "#14b8a6" },
  { name: "Sleep 8hrs", emoji: "\u{1F634}", color: "#6366f1" },
] as const;

export const ENCOURAGEMENT_MESSAGES = {
  high: [
    "You're on fire! Keep it up!",
    "Amazing consistency! Your garden is thriving!",
    "Look at you go! Incredible progress!",
  ],
  medium: [
    "Solid progress! Every day counts.",
    "You're building great habits!",
    "Keep going — your garden is growing!",
  ],
  low: [
    "Welcome back! Your garden missed you.",
    "Every step forward matters.",
    "Today is a fresh start. You've got this!",
  ],
  zero: [
    "Ready when you are! Let's grow together.",
    "Your garden is waiting for you!",
    "Start small — even one habit makes a difference.",
  ],
} as const;

export const PRICING = {
  monthly: { price: 2.99, label: "$2.99/mo" },
  annual: { price: 19.99, label: "$19.99/yr", savings: "Save 44%" },
  lifetime: { price: 14.99, label: "$14.99", note: "One-time, limited time" },
} as const;
