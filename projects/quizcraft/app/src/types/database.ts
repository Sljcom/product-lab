// Supabase database types for QuizCraft

export type GameSettings = {
  time_limit: number;
  show_answers: boolean;
  scoring_mode: 'individual' | 'team';
  shuffle_questions: boolean;
  max_players: number;
};

export type Profile = {
  id: string;
  display_name: string;
  avatar_url: string | null;
  games_played: number;
  games_won: number;
  total_score: number;
  created_at: string;
};

export type ProfileInsert = Omit<Profile, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export type ProfileUpdate = Partial<Profile>;

export type Deck = {
  id: string;
  owner_id: string;
  title: string;
  description: string | null;
  category: string | null;
  is_public: boolean;
  question_count: number;
  created_at: string;
  updated_at: string;
};

export type DeckInsert = Omit<Deck, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export type DeckUpdate = Partial<Deck>;

export type Question = {
  id: string;
  deck_id: string;
  question_text: string;
  options: string[];
  correct_index: number;
  difficulty: 'easy' | 'medium' | 'hard';
  time_limit: number;
  sort_order: number;
  created_at: string;
};

export type QuestionInsert = Omit<Question, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export type QuestionUpdate = Partial<Question>;

export type Game = {
  id: string;
  code: string;
  host_id: string;
  deck_id: string;
  status: 'lobby' | 'playing' | 'finished';
  settings: GameSettings;
  current_question: number;
  started_at: string | null;
  finished_at: string | null;
  created_at: string;
};

export type GameInsert = Omit<Game, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export type GameUpdate = Partial<Game>;

export type GamePlayer = {
  id: string;
  game_id: string;
  user_id: string | null;
  display_name: string;
  team_name: string | null;
  score: number;
  correct_count: number;
  streak: number;
  joined_at: string;
};

export type GamePlayerInsert = Omit<GamePlayer, 'id'> & {
  id?: string;
};

export type GamePlayerUpdate = Partial<GamePlayer>;

export type GameAnswer = {
  id: string;
  game_id: string;
  player_id: string;
  question_id: string;
  selected_index: number | null;
  is_correct: boolean;
  answer_time_ms: number | null;
  points_awarded: number;
  created_at: string;
};

export type GameAnswerInsert = Omit<GameAnswer, 'id' | 'created_at'> & {
  id?: string;
  created_at?: string;
};

export type GameAnswerUpdate = Partial<GameAnswer>;

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: ProfileInsert;
        Update: ProfileUpdate;
      };
      decks: {
        Row: Deck;
        Insert: DeckInsert;
        Update: DeckUpdate;
      };
      questions: {
        Row: Question;
        Insert: QuestionInsert;
        Update: QuestionUpdate;
      };
      games: {
        Row: Game;
        Insert: GameInsert;
        Update: GameUpdate;
      };
      game_players: {
        Row: GamePlayer;
        Insert: GamePlayerInsert;
        Update: GamePlayerUpdate;
      };
      game_answers: {
        Row: GameAnswer;
        Insert: GameAnswerInsert;
        Update: GameAnswerUpdate;
      };
    };
  };
};
