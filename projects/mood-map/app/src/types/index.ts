export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodEntry {
  id: string;
  userId: string | null;
  moodLevel: MoodLevel;
  lat: number | null;
  lng: number | null;
  placeName: string | null;
  note: string | null;
  createdAt: string; // ISO 8601
  syncedAt: string | null;
}

export interface Place {
  name: string;
  lat: number;
  lng: number;
  entryCount: number;
  avgMoodLevel: number;
  entries: MoodEntry[];
}

export type SubscriptionTier = "free" | "pro";

export interface UserProfile {
  id: string;
  email: string;
  tier: SubscriptionTier;
  createdAt: string;
}

export const MOOD_CONFIG: Record<
  MoodLevel,
  { label: string; color: string; bgClass: string; textClass: string }
> = {
  1: {
    label: "Very Low",
    color: "#E8846A",
    bgClass: "bg-mood-verylow",
    textClass: "text-mood-verylow",
  },
  2: {
    label: "Low",
    color: "#E8B56A",
    bgClass: "bg-mood-low",
    textClass: "text-mood-low",
  },
  3: {
    label: "Neutral",
    color: "#C4C4B2",
    bgClass: "bg-mood-neutral",
    textClass: "text-mood-neutral",
  },
  4: {
    label: "Good",
    color: "#7DC5A8",
    bgClass: "bg-mood-good",
    textClass: "text-mood-good",
  },
  5: {
    label: "Excellent",
    color: "#4AABA2",
    bgClass: "bg-mood-excellent",
    textClass: "text-mood-excellent",
  },
};
