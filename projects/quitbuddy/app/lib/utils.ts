import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatStreak(days: number): string {
  if (days === 0) return 'Day 0';
  if (days === 1) return 'Day 1';
  return `Day ${days}`;
}

export function formatMoneySaved(
  dailyCostUsd: number,
  daysSince: number
): string {
  const saved = dailyCostUsd * daysSince;
  if (saved < 100) return `$${saved.toFixed(2)}`;
  return `$${Math.round(saved).toLocaleString()}`;
}

export function getDaysSince(dateStr: string): number {
  const quit = new Date(dateStr);
  const now = new Date();
  quit.setHours(0, 0, 0, 0);
  now.setHours(0, 0, 0, 0);
  return Math.max(0, Math.floor((now.getTime() - quit.getTime()) / 86400000));
}

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

export function generateUsername(): string {
  const adjectives = [
    'Quiet', 'Calm', 'Brave', 'Kind', 'Steady', 'Bold', 'Gentle',
    'Strong', 'Clear', 'Bright', 'Fresh', 'Still', 'Warm', 'Free',
  ];
  const nouns = [
    'Oak', 'River', 'Stone', 'Dawn', 'Sky', 'Path', 'Leaf', 'Moon',
    'Star', 'Rain', 'Wind', 'Flame', 'Tide', 'Mist',
  ];
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(Math.random() * 99) + 1;
  return `${adj}${noun}${num}`;
}
