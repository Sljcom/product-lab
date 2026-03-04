import { useWeekMoodData, useMoodStats } from "./useMoodData";
import { useAuthStore } from "@/stores/authStore";
import WeekChart from "./WeekChart";
import MoodBadge from "@/components/MoodBadge";
import Card from "@/components/ui/Card";
import UpgradeBanner from "@/components/UpgradeBanner";
import Spinner from "@/components/ui/Spinner";
import { Lock } from "lucide-react";
import type { MoodType } from "@/types/entry";

function DashboardPage() {
  const profile = useAuthStore((s) => s.profile);
  const isPremium = profile?.subscription_tier === "premium";
  const { data: weekData, isLoading: weekLoading } = useWeekMoodData();
  const { data: stats, isLoading: statsLoading } = useMoodStats();

  if (weekLoading || statsLoading) {
    return (
      <div className="flex justify-center py-16">
        <Spinner size="lg" />
      </div>
    );
  }

  const entriesThisWeek =
    weekData?.reduce((sum, d) => sum + d.entryCount, 0) ?? 0;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-xl font-bold text-gray-900">Mood Dashboard</h1>

      <Card>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-700">This Week</h2>
          <span className="text-xs text-gray-400">
            {entriesThisWeek} {entriesThisWeek === 1 ? "entry" : "entries"}
          </span>
        </div>
        {weekData && weekData.length > 0 ? (
          <WeekChart data={weekData} />
        ) : (
          <p className="py-8 text-center text-sm text-gray-400">
            No entries this week yet
          </p>
        )}
      </Card>

      {stats && stats.totalEntries > 0 && (
        <Card>
          <h2 className="mb-3 text-sm font-semibold text-gray-700">
            Top Moods (Last 30 Days)
          </h2>
          <div className="flex flex-wrap gap-2">
            {stats.moodBreakdown.slice(0, 5).map(({ mood, count }) => (
              <div key={mood} className="flex items-center gap-2">
                <MoodBadge mood={mood as MoodType} size="sm" />
                <span className="text-xs text-gray-400">{count}</span>
              </div>
            ))}
          </div>
          {stats.topMood && (
            <p className="mt-3 text-sm text-gray-500">
              Your most common mood is{" "}
              <span className="font-medium text-gray-700">
                {stats.topMood}
              </span>
            </p>
          )}
        </Card>
      )}

      {!isPremium && (
        <>
          <Card className="relative overflow-hidden">
            <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 backdrop-blur-sm">
              <div className="text-center">
                <Lock className="mx-auto mb-2 size-6 text-gray-400" />
                <p className="text-sm font-medium text-gray-600">
                  Monthly insights are a Premium feature
                </p>
              </div>
            </div>
            <h2 className="mb-3 text-sm font-semibold text-gray-700">
              Monthly Calendar
            </h2>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: 28 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded bg-gray-100"
                />
              ))}
            </div>
          </Card>

          <UpgradeBanner message="Unlock monthly mood calendar, AI weekly insights, and detailed mood analysis" />
        </>
      )}

      {isPremium && (
        <Card>
          <h2 className="mb-3 text-sm font-semibold text-gray-700">
            Weekly Insights
          </h2>
          <p className="text-sm text-gray-500">
            AI-generated insights will appear here after your first full week of
            journaling.
          </p>
        </Card>
      )}
    </div>
  );
}

export default DashboardPage;
