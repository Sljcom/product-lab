import { useDailyStats } from "../../hooks/useDailyStats.ts";
import { useStorage } from "../../hooks/useStorage.ts";
import type { UserSettings } from "../../shared/types.ts";
import { DEFAULT_SETTINGS } from "../../shared/constants.ts";
import StatCard from "../components/StatCard.tsx";
import CategoryChart from "../components/CategoryChart.tsx";
import SiteList from "../components/SiteList.tsx";
import EmptyStateIllustration from "../../components/illustrations/EmptyStateIllustration.tsx";

function formatTotalTime(seconds: number): string {
  if (seconds < 60) return "0m";
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  if (hours === 0) return `${minutes}m`;
  return minutes > 0 ? `${hours}h ${minutes}m` : `${hours}h`;
}

function DailyView() {
  const { data, loading } = useDailyStats();
  const { value: settings } = useStorage<UserSettings>(
    "settings",
    DEFAULT_SETTINGS
  );

  if (loading) {
    return (
      <div className="space-y-3 p-4">
        <div className="h-16 animate-pulse rounded-lg bg-surface-hover" />
        <div className="h-20 animate-pulse rounded-lg bg-surface-hover" />
        <div className="h-32 animate-pulse rounded-lg bg-surface-hover" />
      </div>
    );
  }

  if (!data || data.totalSeconds === 0) {
    return (
      <div className="flex flex-col items-center justify-center px-4 py-8 text-center">
        <EmptyStateIllustration className="mb-4 h-24 w-24" />
        <h3 className="font-heading text-sm font-semibold text-text">
          No data yet
        </h3>
        <p className="mt-1 text-xs text-text-secondary">
          Check back after browsing for a bit. We&apos;ll have insights for you
          soon.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-4">
      {/* Total screen time */}
      <StatCard
        value={formatTotalTime(data.totalSeconds)}
        label="Screen time today"
      />

      {/* Category breakdown */}
      <CategoryChart
        categories={data.categories}
        totalSeconds={data.totalSeconds}
      />

      {/* Top sites */}
      <SiteList
        sites={data.sites}
        totalSeconds={data.totalSeconds}
        categoryOverrides={settings.categoryOverrides}
      />

      {/* Break compliance */}
      <div className="rounded-lg border border-border bg-surface p-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-secondary">Breaks taken</span>
          <span className="font-mono text-sm font-medium text-text">
            {data.breaks.taken} / {data.breaks.suggested}
          </span>
        </div>
        {data.breaks.suggested > 0 && (
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-primary transition-all duration-300"
              style={{
                width: `${Math.min(100, (data.breaks.taken / data.breaks.suggested) * 100)}%`,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default DailyView;
