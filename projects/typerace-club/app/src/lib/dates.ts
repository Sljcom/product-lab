/** Get today's date as YYYY-MM-DD (UTC) */
export function getTodayUTC(): string {
  return new Date().toISOString().split('T')[0];
}

/** Format a date string for display */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00Z');
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/** Check if a date string is today */
export function isToday(dateStr: string): boolean {
  return dateStr === getTodayUTC();
}

/** Get ordinal suffix for a rank number */
export function rankSuffix(rank: number): string {
  const mod10 = rank % 10;
  const mod100 = rank % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${rank}th`;
  if (mod10 === 1) return `${rank}st`;
  if (mod10 === 2) return `${rank}nd`;
  if (mod10 === 3) return `${rank}rd`;
  return `${rank}th`;
}
