export type SprintStatus = "active" | "completed" | "abandoned";

export interface UserSprint {
  id: string;
  user_id: string;
  sprint_id: string;
  status: SprintStatus;
  started_at: string;
  completed_at: string | null;
  cards_completed: number;
  cards_total: number;
}

export interface CardProgress {
  id: string;
  user_id: string;
  sprint_id: string;
  card_id: string;
  ease_factor: number;
  interval_days: number;
  repetitions: number;
  next_review: string;
  is_mastered: boolean;
  last_reviewed: string;
}

export interface Session {
  id: string;
  user_id: string;
  sprint_id: string;
  cards_reviewed: number;
  xp_earned: number;
  completed_at: string;
}

export interface SessionCard {
  card_id: string;
  sprint_id: string;
  is_review: boolean;
}
