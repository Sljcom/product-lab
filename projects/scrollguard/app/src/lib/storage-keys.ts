export const STORAGE_KEYS = {
  dailyPrefix: "scrollguard:daily:",
  tracking: "scrollguard:tracking",
  settings: "scrollguard:settings",
  overrides: "scrollguard:overrides",
  nudgeDismissed: "scrollguard:nudge-dismissed",
  onboarded: "scrollguard:onboarded",
} as const;

export function dailyKey(date: string): string {
  return `${STORAGE_KEYS.dailyPrefix}${date}`;
}
