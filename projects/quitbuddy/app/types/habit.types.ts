export type HabitCategory =
  | 'smoking'
  | 'alcohol'
  | 'social_media'
  | 'sugar'
  | 'gambling'
  | 'other';

export interface Habit {
  id: string;
  user_id: string;
  name: string;
  category: HabitCategory;
  quit_date: string; // ISO date string
  daily_cost_usd: number | null;
  is_active: boolean;
  created_at: string;
}

export interface Streak {
  id: string;
  habit_id: string;
  current_streak_days: number;
  longest_streak_days: number;
  total_slip_count: number;
  last_checkin_date: string | null;
  updated_at: string;
}

export interface Milestone {
  id: string;
  habit_id: string;
  badge_name: string;
  days_count: number;
  awarded_at: string;
  shared: boolean;
}

export interface HabitWithStreak extends Habit {
  streak: Streak | null;
  milestones: Milestone[];
}

// For anonymous (localStorage) tracking
export interface AnonymousHabit {
  id: string;
  name: string;
  category: HabitCategory;
  quit_date: string;
  daily_cost_usd: number | null;
  created_at: string;
  check_in_dates: string[]; // ISO date strings for each check-in
  slip_dates: string[];
}

export const MILESTONE_THRESHOLDS: { days: number; name: string }[] = [
  { days: 1, name: '1 Day' },
  { days: 3, name: '3 Days' },
  { days: 7, name: '1 Week' },
  { days: 14, name: '2 Weeks' },
  { days: 30, name: '1 Month' },
  { days: 90, name: '90 Days' },
  { days: 180, name: '6 Months' },
  { days: 365, name: '1 Year' },
];

export const CATEGORY_LABELS: Record<HabitCategory, string> = {
  smoking: 'Smoking / Vaping',
  alcohol: 'Alcohol',
  social_media: 'Social Media',
  sugar: 'Sugar / Junk Food',
  gambling: 'Gambling',
  other: 'Other',
};
