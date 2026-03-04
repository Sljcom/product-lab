"use client";

import { BadgeCard } from "@/features/xp/badge-card";
import { BADGE_DEFINITIONS } from "@/lib/constants";
import type { BadgeType, UserBadge } from "@/types/user";

interface BadgeGridProps {
  earnedBadges: UserBadge[];
}

export function BadgeGrid({ earnedBadges }: BadgeGridProps) {
  const allBadgeTypes = Object.keys(BADGE_DEFINITIONS) as BadgeType[];
  const earnedTypes = new Set(earnedBadges.map((b) => b.badge_type));

  return (
    <div>
      <h3 className="mb-3 text-sm font-medium text-gray-500 dark:text-gray-400">
        Badges ({earnedBadges.length}/{allBadgeTypes.length})
      </h3>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
        {allBadgeTypes.map((type) => (
          <BadgeCard key={type} badgeType={type} earned={earnedTypes.has(type)} />
        ))}
      </div>
    </div>
  );
}
