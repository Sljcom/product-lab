import { format, formatDistanceToNow } from "date-fns";

export function formatDate(date: string): string {
  return format(new Date(date), "MMM d, yyyy");
}

export function formatRelativeTime(date: string): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 1) + "\u2026";
}

export function createEmptyPattern(tracks: number, steps: number): boolean[][] {
  return Array.from({ length: tracks }, () =>
    Array.from({ length: steps }, () => false),
  );
}

export function clampBpm(bpm: number): number {
  return Math.max(60, Math.min(200, Math.round(bpm)));
}
