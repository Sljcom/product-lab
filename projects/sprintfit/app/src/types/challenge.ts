export type ActivityType =
  | "steps"
  | "running"
  | "walking"
  | "yoga"
  | "pushups"
  | "plank"
  | "meditation"
  | "custom";

export type ChallengeUnit = "steps" | "minutes" | "seconds" | "reps" | "custom";

export type ChallengeStatus = "upcoming" | "active" | "completed";

export interface Challenge {
  id: string;
  creator_id: string;
  title: string;
  description: string | null;
  activity_type: ActivityType;
  custom_activity_name: string | null;
  unit: ChallengeUnit;
  daily_goal: number | null;
  start_date: string;
  end_date: string;
  is_public: boolean;
  slug: string;
  participant_count: number;
  status: ChallengeStatus;
  created_at: string;
}

export interface ChallengeParticipant {
  id: string;
  challenge_id: string;
  user_id: string;
  joined_at: string;
  total_value: number;
}

export interface ChallengeWithCreator extends Challenge {
  creator: {
    display_name: string;
    avatar_url: string | null;
  };
}
