export const DIETARY_OPTIONS = [
  { id: "vegetarian", label: "Vegetarian" },
  { id: "vegan", label: "Vegan" },
  { id: "gluten_free", label: "Gluten-Free" },
  { id: "dairy_free", label: "Dairy-Free" },
  { id: "nut_allergy", label: "Nut Allergy" },
  { id: "halal", label: "Halal" },
  { id: "kosher", label: "Kosher" },
] as const;

export const RSVP_STATUSES = ["going", "not_going", "maybe"] as const;
export type RsvpStatus = (typeof RSVP_STATUSES)[number];

export const EVENT_THEMES = {
  birthday: { bg: "from-pink-400 to-purple-500", emoji: "\u{1F382}", label: "Birthday" },
  dinner: { bg: "from-amber-400 to-orange-500", emoji: "\u{1F37D}\uFE0F", label: "Dinner Party" },
  gamenight: { bg: "from-blue-400 to-indigo-500", emoji: "\u{1F3B2}", label: "Game Night" },
  holiday: { bg: "from-red-400 to-green-500", emoji: "\u{1F384}", label: "Holiday" },
  potluck: { bg: "from-green-400 to-teal-500", emoji: "\u{1F958}", label: "Potluck" },
  bbq: { bg: "from-orange-400 to-red-500", emoji: "\u{1F525}", label: "BBQ" },
  babyshower: { bg: "from-sky-300 to-pink-300", emoji: "\u{1F476}", label: "Baby Shower" },
  casual: { bg: "from-slate-400 to-gray-500", emoji: "\u2728", label: "Casual" },
} as const;

export type EventTheme = keyof typeof EVENT_THEMES;

export const RECURRENCE_OPTIONS = [
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Bi-weekly" },
  { value: "monthly", label: "Monthly" },
] as const;

export const APP_NAME = "GatherUp";
export const APP_DESCRIPTION =
  "The simplest way to plan group events. Create an event, share a link, collect RSVPs with dietary preferences, coordinate who's bringing what.";
