export interface Club {
  id: string;
  name: string;
  description: string | null;
  invite_code: string;
  created_by: string;
  is_pro: boolean;
  created_at: string;
}

export interface ClubMember {
  club_id: string;
  user_id: string;
  username: string;
  joined_at: string;
  weekly_wpm: number;
}

export interface ClubWithMembers extends Club {
  member_count: number;
  members: ClubMember[];
}

export interface UserProfile {
  id: string;
  username: string;
  wpm_best: number;
  is_pro: boolean;
  created_at: string;
  streak_current: number;
  streak_best: number;
  last_race_date: string | null;
  total_races: number;
  avg_wpm: number;
  avg_accuracy: number;
}
