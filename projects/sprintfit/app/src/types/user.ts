export interface UserProfile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  bio: string | null;
  xp: number;
  level: number;
  streak_days: number;
  streak_last_date: string | null;
  created_at: string;
  updated_at: string;
}

export type BadgeType =
  | "first_challenge"
  | "7_day_streak"
  | "14_day_streak"
  | "30_day_streak"
  | "challenge_creator"
  | "invite_5_friends"
  | "10_challenges_completed"
  | "step_champion"
  | "pushup_master"
  | "yoga_warrior";

export interface UserBadge {
  id: string;
  user_id: string;
  badge_type: BadgeType;
  earned_at: string;
}

export interface BadgeDefinition {
  type: BadgeType;
  name: string;
  description: string;
  icon: string;
}
