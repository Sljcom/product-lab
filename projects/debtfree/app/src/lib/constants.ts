import type { DebtType } from '@/types/debt';
import type { BadgeId } from '@/types/badge';
import { BADGE_DEFINITIONS } from '@/types/badge';

export { BADGE_DEFINITIONS };
export type { BadgeId };

export const APP_NAME = 'DebtFree';
export const APP_DESCRIPTION = 'The privacy-first debt payoff tracker with motivational milestones. Track your debts, choose your strategy, and climb your way to financial freedom.';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://debtfree.app';

export const AVATAR_OPTIONS = [
  { id: 0, emoji: '🧑' },
  { id: 1, emoji: '🦊' },
  { id: 2, emoji: '🐻' },
  { id: 3, emoji: '🦁' },
  { id: 4, emoji: '🐸' },
  { id: 5, emoji: '🦉' },
  { id: 6, emoji: '🐙' },
  { id: 7, emoji: '🦋' },
  { id: 8, emoji: '🐢' },
  { id: 9, emoji: '🦈' },
  { id: 10, emoji: '🚀' },
  { id: 11, emoji: '💎' },
] as const;

export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: 'Strategies', href: '/strategies', icon: 'TrendingDown' },
  { label: 'Badges', href: '/badges', icon: 'Award' },
  { label: 'Settings', href: '/settings', icon: 'Settings' },
] as const;

export const FREE_DEBT_LIMIT = 3;
export const MAX_DEBTS = 50;
export const MAX_EXTRA_PAYMENT = 2000;

export const PRICING = {
  free: { name: 'Free', price: 0, label: '$0', debtLimit: FREE_DEBT_LIMIT },
  monthly: { name: 'Pro Monthly', price: 2.99, label: '$2.99/mo', debtLimit: MAX_DEBTS },
  annual: { name: 'Pro Annual', price: 24.99, label: '$24.99/yr', debtLimit: MAX_DEBTS },
  lifetime: { name: 'Pro Lifetime', price: 29.99, label: '$29.99', debtLimit: MAX_DEBTS },
} as const;

export const MILESTONE_THRESHOLDS = [10, 25, 50, 75, 100] as const;

export const DEBT_TYPES: DebtType[] = [
  'credit-card',
  'student-loan',
  'car-loan',
  'medical',
  'personal',
  'mortgage',
  'other',
];

export const DEBT_TYPE_CONFIG: Record<DebtType, { label: string; color: string; icon: string }> = {
  'credit-card': { label: 'Credit Card', color: '#f43f5e', icon: 'CreditCard' },
  'student-loan': { label: 'Student Loan', color: '#0ea5e9', icon: 'GraduationCap' },
  'car-loan': { label: 'Car Loan', color: '#f59e0b', icon: 'Car' },
  medical: { label: 'Medical', color: '#10b981', icon: 'Heart' },
  personal: { label: 'Personal Loan', color: '#8b5cf6', icon: 'Banknote' },
  mortgage: { label: 'Mortgage', color: '#6366f1', icon: 'Home' },
  other: { label: 'Other', color: '#64748b', icon: 'CircleDollarSign' },
};
