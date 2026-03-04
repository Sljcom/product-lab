export type BadgeId =
  | 'first-payment'
  | 'first-debt-added'
  | 'ten-percent'
  | 'twenty-five-percent'
  | 'fifty-percent'
  | 'seventy-five-percent'
  | 'debt-slayer'
  | 'debt-free'
  | 'streak-7'
  | 'streak-30'
  | 'snowball-starter'
  | 'avalanche-starter';

export interface Badge {
  id: BadgeId;
  name: string;
  description: string;
  icon: string;
  earned_at: string | null;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: BadgeId;
  earned_at: string;
}

export const BADGE_DEFINITIONS: Record<BadgeId, { name: string; description: string; icon: string }> = {
  'first-payment': {
    name: 'First Step',
    description: 'Logged your first payment',
    icon: '👣',
  },
  'first-debt-added': {
    name: 'Facing It',
    description: 'Added your first debt to track',
    icon: '📋',
  },
  'ten-percent': {
    name: 'Getting Started',
    description: 'Paid off 10% of your total debt',
    icon: '📈',
  },
  'twenty-five-percent': {
    name: 'Quarter Crushed',
    description: 'Paid off 25% of your total debt',
    icon: '🎯',
  },
  'fifty-percent': {
    name: 'Halfway Hero',
    description: 'Paid off 50% of your total debt',
    icon: '⭐',
  },
  'seventy-five-percent': {
    name: 'Almost There',
    description: 'Paid off 75% of your total debt',
    icon: '🚀',
  },
  'debt-slayer': {
    name: 'Debt Slayer',
    description: 'Completely paid off one debt',
    icon: '⚔️',
  },
  'debt-free': {
    name: 'Debt Free!',
    description: 'All debts paid off — you did it!',
    icon: '🏆',
  },
  'streak-7': {
    name: 'Week Warrior',
    description: '7-day payment streak',
    icon: '🔥',
  },
  'streak-30': {
    name: 'Monthly Master',
    description: '30-day payment streak',
    icon: '💪',
  },
  'snowball-starter': {
    name: 'Snowball Starter',
    description: 'Started with the snowball strategy',
    icon: '⛄',
  },
  'avalanche-starter': {
    name: 'Avalanche Starter',
    description: 'Started with the avalanche strategy',
    icon: '🏔️',
  },
};
