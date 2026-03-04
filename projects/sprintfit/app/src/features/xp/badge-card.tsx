import { BADGE_DEFINITIONS } from "@/lib/constants";
import type { BadgeType } from "@/types/user";
import { cn } from "@/lib/utils";

interface BadgeCardProps {
  badgeType: BadgeType;
  earned: boolean;
}

export function BadgeCard({ badgeType, earned }: BadgeCardProps) {
  const definition = BADGE_DEFINITIONS[badgeType];
  if (!definition) return null;

  return (
    <div
      className={cn(
        "flex flex-col items-center gap-1 rounded-lg border p-3 text-center",
        earned
          ? "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/10"
          : "border-gray-200 opacity-40 dark:border-gray-700",
      )}
    >
      <span className="text-2xl">{definition.icon}</span>
      <span className="text-xs font-medium text-gray-900 dark:text-gray-100">
        {definition.name}
      </span>
      <span className="text-[10px] text-gray-500 dark:text-gray-400">
        {definition.description}
      </span>
    </div>
  );
}
