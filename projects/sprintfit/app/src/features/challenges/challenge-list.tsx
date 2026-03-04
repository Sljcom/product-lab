"use client";

import { ChallengeCard } from "@/features/challenges/challenge-card";
import type { Challenge } from "@/types/challenge";

interface ChallengeListProps {
  challenges: Challenge[];
  emptyMessage?: string;
  showJoinCta?: boolean;
}

export function ChallengeList({ challenges, emptyMessage = "No challenges yet", showJoinCta }: ChallengeListProps) {
  if (challenges.length === 0) {
    return (
      <div className="rounded-lg border-2 border-dashed border-gray-200 p-8 text-center dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      {challenges.map((challenge) => (
        <ChallengeCard key={challenge.id} challenge={challenge} showJoinCta={showJoinCta} />
      ))}
    </div>
  );
}
