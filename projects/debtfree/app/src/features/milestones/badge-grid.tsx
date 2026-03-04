'use client';

import type { BadgeId, UserBadge } from '@/types/badge';
import { BADGE_DEFINITIONS } from '@/types/badge';
import { Lock } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface BadgeGridProps {
  earnedBadges: UserBadge[];
}

export function BadgeGrid({ earnedBadges }: BadgeGridProps) {
  const allBadgeIds = Object.keys(BADGE_DEFINITIONS) as BadgeId[];
  const earnedMap = new Map(earnedBadges.map((b) => [b.badge_id, b.earned_at]));

  const earned = allBadgeIds.filter((id) => earnedMap.has(id));
  const unearned = allBadgeIds.filter((id) => !earnedMap.has(id));
  const orderedIds = [...earned, ...unearned];

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Your Badges</h2>
        <p className="text-sm text-gray-500">{earned.length} / {allBadgeIds.length} earned</p>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {orderedIds.map((id) => {
          const badge = BADGE_DEFINITIONS[id];
          const isEarned = earnedMap.has(id);
          return (
            <Card
              key={id}
              padding="sm"
              className={isEarned ? 'border-emerald-200 bg-emerald-50' : 'opacity-50'}
            >
              <div className="flex flex-col items-center text-center">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-full text-2xl"
                  style={{
                    backgroundColor: isEarned ? '#d1fae520' : '#f1f5f9',
                  }}
                >
                  {isEarned ? badge.icon : <Lock className="h-5 w-5 text-slate-400" />}
                </div>
                <p className="mt-2 text-xs font-semibold text-slate-900">{badge.name}</p>
                <p className="mt-0.5 text-[10px] text-slate-500">{badge.description}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
