import { clsx } from "clsx";
import {
  DIFFICULTY_LEVELS_DND,
  DIFFICULTY_LEVELS_PF2E,
  FREE_TIER_DAILY_LIMIT,
  PRO_TIER_DAILY_LIMIT,
  TEAM_TIER_DAILY_LIMIT,
} from "@/lib/constants";

export function cn(
  ...classes: (string | undefined | null | false)[]
): string {
  return clsx(classes);
}

export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffSeconds = Math.floor(diffMs / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);

  if (diffSeconds < 60) return "just now";
  if (diffMinutes === 1) return "1 minute ago";
  if (diffMinutes < 60) return `${diffMinutes} minutes ago`;
  if (diffHours === 1) return "1 hour ago";
  if (diffHours < 24) return `${diffHours} hours ago`;
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffWeeks === 1) return "1 week ago";
  if (diffWeeks < 4) return `${diffWeeks} weeks ago`;
  if (diffMonths === 1) return "1 month ago";
  if (diffMonths < 12) return `${diffMonths} months ago`;

  return formatDate(d);
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trimEnd() + "...";
}

export function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function getDifficultyLevels(
  gameSystem: string
): { value: string; label: string }[] {
  switch (gameSystem) {
    case "pf2e":
      return DIFFICULTY_LEVELS_PF2E;
    case "dnd5e":
      return DIFFICULTY_LEVELS_DND;
    default:
      return DIFFICULTY_LEVELS_DND;
  }
}

export function getGenerationLimit(tier: string): number {
  switch (tier) {
    case "pro":
      return PRO_TIER_DAILY_LIMIT;
    case "team":
      return TEAM_TIER_DAILY_LIMIT;
    default:
      return FREE_TIER_DAILY_LIMIT;
  }
}
