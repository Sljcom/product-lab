import type { HabitCategory } from './habit.types';

export type ReactionType = 'fist_bump' | 'heart' | 'strong';
export type MoodType = 'great' | 'struggling' | 'neutral';

export interface Group {
  id: string;
  name: string;
  habit_category: HabitCategory;
  is_private: boolean;
  max_members: number;
  invite_code: string | null;
  created_by: string;
  created_at: string;
  member_count?: number;
}

export interface GroupMember {
  group_id: string;
  user_id: string;
  joined_at: string;
  username?: string;
}

export interface CheckIn {
  id: string;
  group_id: string;
  user_id: string;
  content: string;
  mood: MoodType;
  is_crisis: boolean;
  created_at: string;
  username?: string;
  reactions?: Reaction[];
}

export interface Reaction {
  check_in_id: string;
  user_id: string;
  reaction_type: ReactionType;
}

export interface ReactionCounts {
  fist_bump: number;
  heart: number;
  strong: number;
}

export const REACTION_LABELS: Record<ReactionType, string> = {
  fist_bump: 'Fist bump',
  heart: 'Heart',
  strong: 'Strong',
};
