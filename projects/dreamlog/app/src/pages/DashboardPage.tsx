import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { PenLine, Sparkles } from "lucide-react";
import { Logo } from "@/components/illustrations/Logo";
import { NightSky } from "@/components/illustrations/NightSky";
import { SleepQualityChart } from "@/components/charts/SleepQualityChart";
import { WeeklySummaryCard } from "@/components/charts/WeeklySummaryCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { getRecentLogs, getSleepLogByDate } from "@/lib/db/sleep-logs";
import { getAllHabits } from "@/lib/db/habits";
import { computeHabitCorrelations } from "@/lib/analysis/correlation";
import { computeWeeklySummary } from "@/lib/analysis/weekly-summary";
import { computeSleepScore } from "@/lib/analysis/sleep-score";
import { getToday, getRelativeDay, formatDuration, getSleepDuration } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";
import type { SleepLog } from "@/types/sleep-log";
import type { WeeklySummary } from "@/types/insight";
import type { SleepScore } from "@/types/insight";

export function DashboardPage() {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<SleepLog[]>([]);
  const [summary, setSummary] = useState<WeeklySummary | null>(null);
  const [score, setScore] = useState<SleepScore | null>(null);
  const [hasLoggedToday, setHasLoggedToday] = useState(false);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState<7 | 30 | 90>(7);

  const loadData = useCallback(async () => {
    const recentLogs = await getRecentLogs(timeRange);
    setLogs(recentLogs);

    const todayLog = await getSleepLogByDate(getToday());
    setHasLoggedToday(!!todayLog);

    const allLogs = await getRecentLogs(90);
    const habits = await getAllHabits();
    computeHabitCorrelations(allLogs, habits);
    setSummary(computeWeeklySummary(allLogs, habits));
    const latestLog = allLogs[0];
    if (latestLog) {
      setScore(computeSleepScore(latestLog));
    }
    setLoading(false);
  }, [timeRange]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-20" />
        </div>
        <Skeleton className="h-48 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (logs.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex min-h-[70dvh] flex-col items-center justify-center gap-6 text-center"
      >
        <NightSky className="w-48 h-48" />
        <div>
          <h2 className="text-xl font-bold text-moonlight">
            Good morning!
          </h2>
          <p className="mt-2 text-sm text-mist">
            Ready to log your first night&apos;s sleep?
          </p>
        </div>
        <Button onClick={() => navigate("/log")}>
          <PenLine className="size-4" />
          Log Your Sleep
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-5 pt-2"
    >
      <div className="flex items-center justify-between">
        <Logo className="h-7" />
        {!hasLoggedToday && (
          <Button size="sm" onClick={() => navigate("/log")}>
            <PenLine className="size-3.5" />
            Log Today
          </Button>
        )}
        {hasLoggedToday && (
          <Badge variant="success">Logged today</Badge>
        )}
      </div>

      {score && score.overall > 0 && (
        <Card glow className="text-center">
          <div className="text-xs font-medium uppercase tracking-wide text-mist">
            Sleep Score
          </div>
          <div
            className={cn(
              "text-4xl font-bold",
              score.overall >= 80
                ? "text-mint"
                : score.overall >= 50
                  ? "text-amber"
                  : "text-coral"
            )}
          >
            {score.overall}
          </div>
          <div className="mt-2 flex justify-center gap-4 text-xs text-mist">
            <span>Quality {score.qualityComponent}%</span>
            <span>Duration {score.durationComponent}%</span>
            <span>Consistency {score.consistencyComponent}%</span>
          </div>
        </Card>
      )}

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-medium text-mist">Sleep Quality</h3>
          <div className="flex gap-1">
            {([7, 30, 90] as const).map((days) => (
              <button
                key={days}
                onClick={() => setTimeRange(days)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                  timeRange === days
                    ? "bg-lavender/20 text-lavender-light"
                    : "text-mist hover:text-moonlight"
                )}
              >
                {days}d
              </button>
            ))}
          </div>
        </div>
        <Card>
          <SleepQualityChart logs={logs} />
        </Card>
      </div>

      {summary && <WeeklySummaryCard summary={summary} />}

      <div className="space-y-2">
        <h3 className="text-sm font-medium text-mist">Recent Entries</h3>
        {logs.slice(0, 5).map((log) => (
          <Card key={log.id} className="flex items-center justify-between p-3">
            <div>
              <div className="text-sm font-semibold text-moonlight">
                {getRelativeDay(log.date)}
              </div>
              <div className="text-xs text-mist">
                {formatDuration(getSleepDuration(log.bedtime, log.wakeTime))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-sm font-bold",
                  log.sleepQuality >= 8
                    ? "bg-mint/15 text-mint"
                    : log.sleepQuality >= 5
                      ? "bg-amber/15 text-amber"
                      : "bg-coral/15 text-coral"
                )}
              >
                {log.sleepQuality}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {logs.length >= 7 && (
        <button
          onClick={() => navigate("/insights")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-lavender/20 bg-lavender/5 px-4 py-3 text-sm font-medium text-lavender-light transition-colors hover:bg-lavender/10"
        >
          <Sparkles className="size-4" />
          View Your Sleep Insights
        </button>
      )}
    </motion.div>
  );
}
