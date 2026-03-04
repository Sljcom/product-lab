export interface DailyChallenge {
  id: string;
  prompt_id: string;
  prompt_text: string;
  constraint_text: string;
  date: string;
  active: boolean;
  submission_count: number;
}

export interface ChallengeSubmission {
  id: string;
  challenge_id: string;
  user_id: string;
  art_url: string;
  votes: number;
  created_at: string;
  artist_name: string;
  artist_rank: string;
  has_voted: boolean;
}

export interface Streak {
  current: number;
  longest: number;
  lastSubmissionDate: string | null;
}
