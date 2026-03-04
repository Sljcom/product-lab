"use client";

import { Avatar } from "@/components/ui/avatar";
import { cn, formatNumber } from "@/lib/utils";

interface LeaderboardRowProps {
  rank: number;
  displayName: string;
  avatarUrl: string | null;
  totalValue: number;
  unit: string;
  isCurrentUser: boolean;
}

function getRankDisplay(rank: number): string {
  if (rank === 1) return "\u{1F947}";
  if (rank === 2) return "\u{1F948}";
  if (rank === 3) return "\u{1F949}";
  return `#${rank}`;
}

export function LeaderboardRow({
  rank,
  displayName,
  avatarUrl,
  totalValue,
  unit,
  isCurrentUser,
}: LeaderboardRowProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2.5",
        isCurrentUser && "bg-emerald-50 dark:bg-emerald-900/10",
      )}
    >
      <span className="w-8 text-center text-sm font-medium">{getRankDisplay(rank)}</span>
      <Avatar src={avatarUrl} name={displayName} size="sm" />
      <span
        className={cn(
          "flex-1 text-sm font-medium text-gray-900 dark:text-gray-100",
          isCurrentUser && "text-emerald-700 dark:text-emerald-400",
        )}
      >
        {displayName}
        {isCurrentUser && (
          <span className="ml-1 text-xs text-emerald-600 dark:text-emerald-500">
            (You)
          </span>
        )}
      </span>
      <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
        {formatNumber(totalValue)} {unit}
      </span>
    </div>
  );
}
