"use client";

import { ChallengeCard } from "@/features/challenges/challenge-card";
import { useChallengeHistory } from "@/features/profile/use-profile";
import type { Challenge } from "@/types/challenge";

interface ChallengeHistoryProps {
  userId: string;
}

export function ChallengeHistory({ userId }: ChallengeHistoryProps) {
  const { data, isLoading } = useChallengeHistory(userId);

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="h-24 animate-pulse rounded-lg bg-gray-100 dark:bg-gray-800" />
        ))}
      </div>
    );
  }

  const challenges = (data ?? [])
    .map((row) => row.challenges as unknown as Challenge)
    .filter(Boolean);

  if (challenges.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">No challenges yet</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} />
      ))}
    </div>
  );
}
