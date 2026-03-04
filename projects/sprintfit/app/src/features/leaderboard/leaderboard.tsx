"use client";

import { Card, CardHeader } from "@/components/ui/card";
import { LeaderboardRow } from "@/features/leaderboard/leaderboard-row";
import { useLeaderboard } from "@/features/leaderboard/use-leaderboard";
import { useAuth } from "@/features/auth/use-auth";

interface LeaderboardProps {
  challengeId: string;
  unit: string;
}

export function Leaderboard({ challengeId, unit }: LeaderboardProps) {
  const { data: entries, isLoading } = useLeaderboard(challengeId);
  const { user } = useAuth();

  if (isLoading) {
    return (
      <Card>
        <CardHeader title="Leaderboard" />
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
          ))}
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader
        title="Leaderboard"
        subtitle={`${entries?.length ?? 0} participants`}
      />
      <div className="space-y-0.5">
        {entries?.map((entry) => (
          <LeaderboardRow
            key={entry.user_id}
            rank={entry.rank}
            displayName={entry.display_name}
            avatarUrl={entry.avatar_url}
            totalValue={entry.total_value}
            unit={unit}
            isCurrentUser={entry.user_id === user?.id}
          />
        ))}
      </div>
    </Card>
  );
}
