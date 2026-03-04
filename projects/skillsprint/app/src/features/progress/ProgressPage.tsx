import { useAuthStore } from "@/stores/authStore";
import { useCompletedSprints, useSessionHistory } from "./useProgress";
import { BadgeGrid } from "./BadgeGrid";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { Flame, Zap, Trophy, Calendar } from "lucide-react";
import { formatDate } from "@/lib/utils";

export function ProgressPage() {
  const profile = useAuthStore((s) => s.profile);
  const { data: completedSprints, isLoading } = useCompletedSprints();
  const { data: sessions } = useSessionHistory();

  if (!profile) return null;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-gray-900">Your Progress</h1>

      <div className="grid grid-cols-2 gap-3">
        <Card padding="sm">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-accent-400/20">
              <Zap className="size-5 fill-accent-500 text-accent-500" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {profile.total_xp.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Total XP</p>
            </div>
          </div>
        </Card>

        <Card padding="sm">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-orange-100">
              <Flame className="size-5 fill-orange-500 text-orange-500" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {profile.longest_streak}
              </p>
              <p className="text-xs text-gray-500">Best Streak</p>
            </div>
          </div>
        </Card>

        <Card padding="sm">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-green-100">
              <Trophy className="size-5 text-green-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {completedSprints?.length ?? 0}
              </p>
              <p className="text-xs text-gray-500">Completed</p>
            </div>
          </div>
        </Card>

        <Card padding="sm">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-blue-100">
              <Calendar className="size-5 text-blue-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-gray-900">
                {sessions?.length ?? 0}
              </p>
              <p className="text-xs text-gray-500">Sessions</p>
            </div>
          </div>
        </Card>
      </div>

      <BadgeGrid
        completedSprintCount={completedSprints?.length ?? 0}
        totalXP={profile.total_xp}
        longestStreak={profile.longest_streak}
      />

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      ) : completedSprints && completedSprints.length > 0 ? (
        <Card>
          <h3 className="mb-3 text-sm font-semibold text-gray-700">
            Completed Sprints
          </h3>
          <div className="flex flex-col gap-2">
            {completedSprints.map((cs: Record<string, unknown>) => {
              const sprint = cs.sprints as Record<string, unknown> | null;
              return (
                <div
                  key={cs.id as string}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                >
                  <div>
                    <p className="font-medium text-gray-800">
                      {(sprint?.title as string) ?? "Unknown Sprint"}
                    </p>
                    <p className="text-xs text-gray-400">
                      Completed{" "}
                      {cs.completed_at
                        ? formatDate(cs.completed_at as string)
                        : ""}
                    </p>
                  </div>
                  <Trophy className="size-5 text-green-500" />
                </div>
              );
            })}
          </div>
        </Card>
      ) : (
        <Card className="text-center">
          <p className="text-gray-400">
            No completed sprints yet. Keep learning!
          </p>
        </Card>
      )}
    </div>
  );
}
