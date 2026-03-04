export type SubscriptionTier = "free" | "pro";

export interface Profile {
  id: string;
  username: string;
  isPro: boolean;
  proUntil: string | null;
  createdAt: string;
}

export interface UserStats {
  totalRaces: number;
  bestWpm: number;
  avgWpm: number;
  avgAccuracy: number;
  recentRaces: RecentRace[];
  wpmTrend: WpmDataPoint[];
}

export interface RecentRace {
  id: string;
  wpm: number;
  accuracy: number;
  timeSeconds: number;
  rank: number;
  textExcerpt: string;
  completedAt: string;
}

export interface WpmDataPoint {
  date: string;
  wpm: number;
}
