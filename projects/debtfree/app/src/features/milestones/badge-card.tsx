'use client';

import { clsx } from 'clsx';
import type { BadgeId } from '@/types/badge';
import { BADGE_DEFINITIONS } from '@/types/badge';
import { formatDate } from '@/lib/utils';

interface BadgeCardProps {
  badgeId: BadgeId;
  earnedAt: string | null;
}

export function BadgeCard({ badgeId, earnedAt }: BadgeCardProps) {
  const def = BADGE_DEFINITIONS[badgeId];
  const isEarned = earnedAt !== null;

  return (
    <div
      className={clsx(
        'flex flex-col items-center rounded-xl border p-4 text-center transition-all',
        isEarned
          ? 'border-emerald-200 bg-emerald-50 shadow-sm'
          : 'border-gray-200 bg-gray-50 opacity-40',
      )}
    >
      <span className="text-3xl">{def.icon}</span>
      <p className={clsx('mt-2 text-sm font-semibold', isEarned ? 'text-gray-900' : 'text-gray-500')}>
        {def.name}
      </p>
      <p className="mt-0.5 text-xs text-gray-500">{def.description}</p>
      {isEarned && earnedAt && (
        <p className="mt-1 text-xs text-emerald-600">Earned {formatDate(earnedAt)}</p>
      )}
    </div>
  );
}
