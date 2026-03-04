"use client";

import { Avatar } from "@/components/ui/avatar";
import { REACTION_EMOJIS } from "@/lib/constants";
import { formatRelativeTime } from "@/lib/utils";
import { addReaction, removeReaction } from "@/features/activity/activity-actions";
import type { ActivityLogWithUser } from "@/types/activity";
import { cn } from "@/lib/utils";
import { useAuth } from "@/features/auth/use-auth";

interface ActivityFeedItemProps {
  activity: ActivityLogWithUser;
  unit: string;
}

export function ActivityFeedItem({ activity, unit }: ActivityFeedItemProps) {
  const { user } = useAuth();

  async function handleReaction(emoji: string) {
    const existing = activity.reactions.find(
      (r) => r.user_id === user?.id && r.emoji === emoji,
    );
    if (existing) {
      await removeReaction(activity.id, emoji);
    } else {
      await addReaction(activity.id, emoji);
    }
  }

  return (
    <div className="flex gap-3 rounded-lg p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50">
      <Avatar
        src={activity.profile.avatar_url}
        name={activity.profile.display_name}
        size="sm"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="font-medium text-gray-900 dark:text-gray-100">
            {activity.profile.display_name}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {formatRelativeTime(activity.created_at)}
          </span>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300">
          Logged{" "}
          <span className="font-semibold">
            {Number(activity.value).toLocaleString()} {unit}
          </span>
        </p>
        {activity.note && (
          <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">
            &ldquo;{activity.note}&rdquo;
          </p>
        )}
        <div className="mt-1.5 flex gap-1">
          {REACTION_EMOJIS.map((r) => {
            const count = activity.reactions.filter((rx) => rx.emoji === r.key).length;
            const hasReacted = activity.reactions.some(
              (rx) => rx.user_id === user?.id && rx.emoji === r.key,
            );
            return (
              <button
                key={r.key}
                onClick={() => handleReaction(r.key)}
                className={cn(
                  "flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs transition-colors",
                  hasReacted
                    ? "border-emerald-300 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-900/20"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-600",
                )}
              >
                <span>{r.emoji}</span>
                {count > 0 && <span>{count}</span>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
