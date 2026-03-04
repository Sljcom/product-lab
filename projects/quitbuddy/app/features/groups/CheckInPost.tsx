'use client';

import { cn, formatRelativeTime } from '@/lib/utils';
import type { CheckIn, ReactionType } from '@/types/group.types';
import { AlertCircle } from 'lucide-react';

interface CheckInPostProps {
  checkIn: CheckIn;
  currentUserId: string;
  onReact: (checkInId: string, type: ReactionType) => void;
}

const REACTIONS: { type: ReactionType; label: string; symbol: string }[] = [
  { type: 'fist_bump', label: 'Fist bump', symbol: '✊' },
  { type: 'heart', label: 'Heart', symbol: '♥' },
  { type: 'strong', label: 'Strong', symbol: '💪' },
];

const MOOD_COLORS: Record<string, string> = {
  great: 'bg-[#4A7C59]/10 text-[#4A7C59]',
  struggling: 'bg-[#E8766A]/10 text-[#E8766A]',
  neutral: 'bg-[#7A7F88]/10 text-[#7A7F88]',
};

// Generate a deterministic color from user_id for the avatar
function getAvatarColor(userId: string): string {
  const colors = [
    '#4A7C59', '#6B9FCC', '#9B89C4', '#E8766A', '#F5C842',
  ];
  const index = userId.charCodeAt(0) % colors.length;
  return colors[index] ?? '#4A7C59';
}

function getInitials(username: string): string {
  return username.slice(0, 2).toUpperCase();
}

export function CheckInPost({
  checkIn,
  currentUserId: _currentUserId,
  onReact,
}: CheckInPostProps) {
  const username = checkIn.username ?? 'Anonymous';
  const avatarColor = getAvatarColor(checkIn.user_id);

  const reactionCounts = (checkIn.reactions ?? []).reduce(
    (acc, r) => {
      acc[r.reaction_type] = (acc[r.reaction_type] ?? 0) + 1;
      return acc;
    },
    {} as Record<ReactionType, number>
  );

  return (
    <article
      className={cn(
        'bg-white rounded-2xl border shadow-sm p-4 space-y-3',
        checkIn.is_crisis
          ? 'border-[#E8766A]/40 bg-[#E8766A]/5'
          : 'border-[#E8E4DE]'
      )}
    >
      {/* Crisis indicator */}
      {checkIn.is_crisis && (
        <div className="flex items-center gap-2 text-[#E8766A] text-xs font-semibold">
          <AlertCircle size={14} />
          Support request
        </div>
      )}

      {/* Header */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
          style={{ backgroundColor: avatarColor }}
          aria-hidden="true"
        >
          {getInitials(username)}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-[#2D3142] truncate">
            @{username}
          </p>
          <p className="text-xs text-[#7A7F88]">
            {formatRelativeTime(checkIn.created_at)}
          </p>
        </div>
        {checkIn.mood && (
          <span
            className={cn(
              'text-xs font-medium px-2 py-0.5 rounded-full',
              MOOD_COLORS[checkIn.mood]
            )}
          >
            {checkIn.mood}
          </span>
        )}
      </div>

      {/* Content */}
      <p className="text-sm text-[#2D3142] leading-relaxed whitespace-pre-wrap">
        {checkIn.content}
      </p>

      {/* Reactions */}
      <div className="flex items-center gap-2 pt-1">
        {REACTIONS.map(({ type, label, symbol }) => (
          <button
            key={type}
            onClick={() => onReact(checkIn.id, type)}
            className={cn(
              'flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium',
              'border border-[#E8E4DE] bg-[#FAF7F2]',
              'hover:border-[#4A7C59] hover:bg-[#4A7C59]/5 hover:text-[#4A7C59]',
              'transition-all duration-150'
            )}
            aria-label={`${label} reaction — ${reactionCounts[type] ?? 0}`}
          >
            <span aria-hidden="true">{symbol}</span>
            {(reactionCounts[type] ?? 0) > 0 && (
              <span className="text-[#7A7F88]">{reactionCounts[type]}</span>
            )}
          </button>
        ))}
      </div>
    </article>
  );
}
