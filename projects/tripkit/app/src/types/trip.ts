import type { UserProfile } from "./user";

export interface Trip {
  id: string;
  name: string;
  destination: string;
  start_date: string;
  end_date: string;
  description: string;
  cover_url: string | null;
  created_by: string;
  invite_token: string;
  created_at: string;
  updated_at: string;
}

export interface TripMember {
  trip_id: string;
  user_id: string;
  role: "owner" | "editor" | "viewer";
  joined_at: string;
  user?: UserProfile;
}

export interface Activity {
  id: string;
  trip_id: string;
  day_index: number;
  order_index: number;
  name: string;
  location: string;
  lat: number | null;
  lng: number | null;
  start_time: string | null;
  end_time: string | null;
  category: ActivityCategory;
  notes: string;
  url: string | null;
  created_by: string;
  created_at: string;
}

export type ActivityCategory =
  | "food"
  | "sightseeing"
  | "transport"
  | "accommodation"
  | "activity"
  | "shopping"
  | "nightlife"
  | "other";

export const ACTIVITY_CATEGORIES: { value: ActivityCategory; label: string; emoji: string }[] = [
  { value: "food", label: "Food & Dining", emoji: "🍽️" },
  { value: "sightseeing", label: "Sightseeing", emoji: "📸" },
  { value: "transport", label: "Transport", emoji: "✈️" },
  { value: "accommodation", label: "Accommodation", emoji: "🏨" },
  { value: "activity", label: "Activity", emoji: "🎯" },
  { value: "shopping", label: "Shopping", emoji: "🛍️" },
  { value: "nightlife", label: "Nightlife", emoji: "🌙" },
  { value: "other", label: "Other", emoji: "📌" },
];

export interface CreateTripInput {
  name: string;
  destination: string;
  start_date: string;
  end_date: string;
  description?: string;
}

export interface CreateActivityInput {
  trip_id: string;
  day_index: number;
  name: string;
  location?: string;
  lat?: number;
  lng?: number;
  start_time?: string;
  end_time?: string;
  category: ActivityCategory;
  notes?: string;
  url?: string;
}
