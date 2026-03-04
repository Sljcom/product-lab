export type MoodType =
  | "happy"
  | "sad"
  | "anxious"
  | "calm"
  | "angry"
  | "excited"
  | "grateful"
  | "nostalgic"
  | "stressed"
  | "neutral";

export interface MoodInfo {
  primary: MoodType;
  secondary: MoodType[];
  intensity: number; // 0-1
}

export interface Entry {
  id: string;
  user_id: string;
  transcription: string;
  formatted_entry: string;
  mood_primary: MoodType;
  mood_secondary: MoodType[];
  mood_intensity: number;
  tags: string[];
  duration_seconds: number;
  created_at: string;
  updated_at: string;
}

export interface MoodDaily {
  id: string;
  user_id: string;
  date: string;
  dominant_mood: MoodType;
  mood_counts: Record<MoodType, number>;
  entry_count: number;
}

export interface WeeklyInsight {
  id: string;
  user_id: string;
  week_start: string;
  insight_text: string;
  patterns: Record<string, string>;
  generated_at: string;
}
