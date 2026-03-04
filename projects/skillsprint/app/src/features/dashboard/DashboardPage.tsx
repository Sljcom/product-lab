import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { useAuthStore } from "@/stores/authStore";
import { useUserSprints } from "./useUserSprints";
import { useSprints } from "@/features/catalog/useSprints";
import { StreakCounter } from "./StreakCounter";
import { ActiveSprintCard } from "./ActiveSprintCard";
import { WeeklyChart } from "./WeeklyChart";
import { XPBadge } from "@/components/XPBadge";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Spinner } from "@/components/ui/Spinner";
import { getXPForNextLevel } from "@/types/gamification";
import type { Sprint } from "@/types/sprint";

export function DashboardPage() {
  const profile = useAuthStore((s) => s.profile);
  const { data: userSprints, isLoading: sprintsLoading } = useUserSprints();
  const { data: allSprints } = useSprints();

  if (!profile) return null;

  const activeSprints = userSprints?.filter((us) => us.status === "active") ?? [];
  const { currentLevelXP, nextLevelXP } = getXPForNextLevel(profile.total_xp);

  const sprintMap = new Map<string, Sprint>();
  for (const s of allSprints ?? []) {
    sprintMap.set(s.id, s);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Hey, {profile.display_name || "Learner"}!
        </h1>
        <p className="text-sm text-gray-500">Ready for today&apos;s session?</p>
      </div>

      <div className="flex items-center justify-between">
        <StreakCounter streak={profile.current_streak} />
        <div className="flex items-center gap-4">
          <XPBadge xp={profile.total_xp} />
          <ProgressRing value={profile.total_xp - currentLevelXP} max={nextLevelXP - currentLevelXP} size={48} strokeWidth={4}>
            <span className="text-xs font-bold text-gray-700">
              {profile.level}
            </span>
          </ProgressRing>
        </div>
      </div>

      <WeeklyChart />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">Active Sprints</h2>
          <Link to="/sprints">
            <Button variant="ghost" size="sm">
              <Plus className="mr-1 size-4" />
              Browse
            </Button>
          </Link>
        </div>

        {sprintsLoading ? (
          <div className="flex justify-center py-8">
            <Spinner />
          </div>
        ) : activeSprints.length > 0 ? (
          <div className="flex flex-col gap-3">
            {activeSprints.map((us) => {
              const sprint = sprintMap.get(us.sprint_id);
              if (!sprint) return null;
              return (
                <ActiveSprintCard
                  key={us.id}
                  sprint={sprint}
                  userSprint={us}
                />
              );
            })}
          </div>
        ) : (
          <Card className="text-center">
            <p className="mb-3 text-gray-500">No active sprints yet.</p>
            <Link to="/sprints">
              <Button size="sm">Browse Catalog</Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  );
}
