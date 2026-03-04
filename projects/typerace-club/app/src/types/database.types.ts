// Supabase database types (manual — would normally be auto-generated)
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          username: string
          wpm_best: number
          wpm_avg: number
          races_count: number
          streak: number
          streak_last_date: string | null
          is_pro: boolean
          pro_until: string | null
          created_at: string
        }
        Insert: Partial<Database['public']['Tables']['profiles']['Row']> & { id: string; username: string }
        Update: Partial<Database['public']['Tables']['profiles']['Row']>
      }
      daily_texts: {
        Row: {
          id: string
          text: string
          title: string
          author: string | null
          category: string
          race_date: string
          char_count: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['daily_texts']['Row'], 'char_count' | 'created_at'>
        Update: Partial<Database['public']['Tables']['daily_texts']['Insert']>
      }
      races: {
        Row: {
          id: string
          user_id: string
          text_id: string
          wpm: number
          accuracy: number
          duration_ms: number
          race_type: 'daily' | 'multiplayer' | 'private'
          rank: number | null
          completed: boolean
          raced_at: string
        }
        Insert: Omit<Database['public']['Tables']['races']['Row'], 'id' | 'raced_at'>
        Update: Partial<Database['public']['Tables']['races']['Insert']>
      }
      clubs: {
        Row: {
          id: string
          name: string
          description: string | null
          invite_code: string
          owner_id: string
          member_count: number
          is_pro: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['clubs']['Row'], 'id' | 'member_count' | 'created_at'>
        Update: Partial<Database['public']['Tables']['clubs']['Insert']>
      }
      club_members: {
        Row: {
          club_id: string
          user_id: string
          joined_at: string
        }
        Insert: Omit<Database['public']['Tables']['club_members']['Row'], 'joined_at'>
        Update: never
      }
      daily_leaderboard: {
        Row: {
          id: string
          race_date: string
          user_id: string
          wpm: number
          accuracy: number
          rank: number | null
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['daily_leaderboard']['Row'], 'id' | 'rank' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['daily_leaderboard']['Insert']>
      }
    }
  }
}
