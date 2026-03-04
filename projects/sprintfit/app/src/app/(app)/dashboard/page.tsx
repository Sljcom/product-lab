"use client";

import { Button } from "@/components/ui/button";
import { ChallengeList } from "@/features/challenges/challenge-list";
import { useMyChallenges } from "@/features/challenges/use-challenges";
import { useAuth } from "@/features/auth/use-auth";
import { XpDisplay } from "@/features/xp/xp-display";
import { Flame, Plus } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { profile } = useAuth();
  const { data: challenges, isLoading } = useMyChallenges();

  const activeChallenges = (challenges ?? []).filter(
    (c) => c.status === "active" || c.status === "upcoming",
  );
  const completedChallenges = (challenges ?? []).filter(
    (c) => c.status === "completed",
  );

  return (
    <div className="space-y-6">
      {/* Welcome section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Hey, {profile?.display_name ?? "there"}!
          </h1>
          <div className="mt-1 flex items-center gap-3">
            {profile && <XpDisplay xp={profile.xp} level={profile.level} compact />}
            {(profile?.streak_days ?? 0) > 0 && (
              <span className="flex items-center gap-1 text-sm text-orange-600">
                <Flame className="h-4 w-4" />
                {profile?.streak_days}d streak
              </span>
            )}
          </div>
        </div>
        <Link href="/challenges/create">
          <Button size="sm">
            <Plus className="mr-1.5 h-4 w-4" />
            Create
          </Button>
        </Link>
      </div>

      {/* Active challenges */}
      <section>
        <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
          Active Challenges ({activeChallenges.length})
        </h2>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="h-24 animate-pulse rounded-xl bg-gray-100 dark:bg-gray-800" />
            ))}
          </div>
        ) : (
          <ChallengeList
            challenges={activeChallenges}
            emptyMessage="No active challenges. Create one or browse public challenges!"
          />
        )}
      </section>

      {/* Completed challenges */}
      {completedChallenges.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">
            Completed ({completedChallenges.length})
          </h2>
          <ChallengeList challenges={completedChallenges} />
        </section>
      )}

      {/* Browse CTA */}
      <div className="rounded-xl border-2 border-dashed border-gray-200 p-6 text-center dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">
          Looking for more challenges?
        </p>
        <Link href="/challenges" className="mt-2 inline-block">
          <Button variant="secondary" size="sm">
            Browse Public Challenges
          </Button>
        </Link>
      </div>
    </div>
  );
}
