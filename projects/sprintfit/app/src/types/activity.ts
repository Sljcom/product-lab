export interface ActivityLog {
  id: string;
  challenge_id: string;
  user_id: string;
  value: number;
  note: string | null;
  photo_url: string | null;
  logged_date: string;
  created_at: string;
}

export interface ActivityLogWithUser extends ActivityLog {
  profile: {
    display_name: string;
    avatar_url: string | null;
  };
  reactions: Reaction[];
}

export interface Reaction {
  id: string;
  activity_log_id: string;
  user_id: string;
  emoji: ReactionEmoji;
  created_at: string;
}

export type ReactionEmoji = "fire" | "clap" | "highfive";
