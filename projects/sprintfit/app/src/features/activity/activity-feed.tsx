"use client";

import { ActivityFeedItem } from "@/features/activity/activity-feed-item";
import { useActivities } from "@/features/activity/use-activities";

interface ActivityFeedProps {
  challengeId: string;
  unit: string;
}

export function ActivityFeed({ challengeId, unit }: ActivityFeedProps) {
  const { data: activities, isLoading } = useActivities(challengeId);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
        ))}
      </div>
    );
  }

  if (!activities?.length) {
    return (
      <div className="rounded-lg border-2 border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">
          No activity yet. Be the first to log!
        </p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-gray-100 dark:divide-gray-800">
      {activities.map((activity) => (
        <ActivityFeedItem key={activity.id} activity={activity} unit={unit} />
      ))}
    </div>
  );
}
