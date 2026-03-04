export type TextCategory = 'literature' | 'movie' | 'philosophy' | 'general' | 'dev';

export interface DailyText {
  id: string;
  date: string;
  title: string;
  author: string | null;
  content: string;
  category: TextCategory;
}

export interface DailyResult {
  id: string;
  user_id: string;
  date: string;
  wpm: number;
  accuracy: number;
  time_ms: number;
  rank: number | null;
}

export interface LeaderboardEntry {
  rank: number;
  username: string;
  wpm: number;
  accuracy: number;
  user_id: string;
}

export type RaceStatus = 'idle' | 'countdown' | 'active' | 'finished';
export type CharState = 'upcoming' | 'correct' | 'incorrect' | 'current';

export interface RacerProgress {
  userId: string;
  username: string;
  progress: number; // 0-100 percentage
  wpm: number;
  isBot: boolean;
}

export interface RaceParticipant {
  id: string;
  race_id: string;
  user_id: string | null;
  username: string;
  is_bot: boolean;
  bot_wpm: number | null;
  wpm_final: number | null;
  accuracy: number | null;
  rank_final: number | null;
  finished_at: string | null;
}

export interface Race {
  id: string;
  text_id: string;
  status: 'waiting' | 'active' | 'finished';
  is_private: boolean;
  invite_code: string | null;
  started_at: string | null;
  created_at: string;
  text?: DailyText;
  participants?: RaceParticipant[];
}
