export const GROUP_CATEGORIES = [
  "Book Club",
  "Board Games",
  "Card Games",
  "Cycling",
  "Dance",
  "Fitness",
  "Gardening",
  "Hiking",
  "Knitting & Crafts",
  "Language Exchange",
  "Maker Space",
  "Music",
  "Outdoors",
  "Photography",
  "Pickleball",
  "Running",
  "Social",
  "Sports",
  "Tennis",
  "Volunteering",
  "Walking",
  "Writing",
  "Yoga",
  "Other",
] as const;

export type GroupCategory = (typeof GROUP_CATEGORIES)[number];

export const RECURRENCE_OPTIONS = [
  { value: "none", label: "One-time event" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Every 2 weeks" },
  { value: "monthly", label: "Monthly" },
] as const;

export const MAX_GROUP_NAME_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 2000;
export const MAX_EVENT_TITLE_LENGTH = 150;
export const MAX_BIO_LENGTH = 500;
export const MAX_LOCATION_LENGTH = 200;
