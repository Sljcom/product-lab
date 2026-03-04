export interface Score {
  id: string;
  room_id: string;
  player_id: string;
  round: number | null;
  category: string | null;
  value: number;
  created_at: string;
}

export interface GameResult {
  id: string;
  room_code: string;
  name: string;
  scoring_format: string;
  final_scores: FinalScoreEntry[];
  winner_name: string;
  player_count: number;
  played_at: string;
  created_by: string | null;
}

export interface FinalScoreEntry {
  player_name: string;
  color: string;
  total: number;
  rank: number;
}
