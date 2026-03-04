export type RankTier =
  | "BRONZE_I" | "BRONZE_II" | "BRONZE_III"
  | "SILVER_I" | "SILVER_II" | "SILVER_III"
  | "GOLD_I" | "GOLD_II" | "GOLD_III"
  | "PLATINUM_I" | "PLATINUM_II" | "PLATINUM_III"
  | "DIAMOND_I" | "DIAMOND_II" | "DIAMOND_III"
  | "MASTER"
  | "GRANDMASTER";

export interface Profile {
  id: string;
  display_name: string;
  avatar_url: string | null;
  rank_tier: RankTier;
  rank_points: number;
  xp: number;
  level: number;
  wins: number;
  losses: number;
  streak: number;
  created_at: string;
}

export interface UserStats {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  currentStreak: number;
  bestStreak: number;
  totalXp: number;
  level: number;
  rankTier: RankTier;
  rankPoints: number;
}

export interface UserPreferences {
  soundEnabled: boolean;
  musicEnabled: boolean;
  showGridLines: boolean;
  equippedPaletteId: string | null;
  equippedFrameId: string | null;
  equippedTitleId: string | null;
}
