export type SortOption = "trending" | "newest" | "most-voted";

export interface GalleryFilter {
  sort: SortOption;
  category: string | null;
  rankTier: string | null;
  timeframe: "today" | "week" | "month" | "all";
}

export interface ArtPiece {
  id: string;
  user_id: string;
  match_id: string | null;
  art_url: string;
  prompt_text: string;
  votes: number;
  created_at: string;
  artist_name: string;
  artist_rank: string;
  has_voted: boolean;
}
