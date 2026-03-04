import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Sparkles, Lock } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { InsightCard } from "@/components/insights/InsightCard";
import { ProgressIndicator } from "@/components/insights/ProgressIndicator";
import { LockedInsight } from "@/components/insights/LockedInsight";
import { CorrelationBars } from "@/components/charts/CorrelationBars";
import { Card } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { getRecentLogs, getSleepLogCount } from "@/lib/db/sleep-logs";
import { getAllHabits } from "@/lib/db/habits";
import { computeHabitCorrelations } from "@/lib/analysis/correlation";
import { generateInsights } from "@/lib/analysis/insights";
import { useAppStore } from "@/stores/useAppStore";
import type { Correlation, Insight } from "@/types/insight";

const REQUIRED_DAYS = 14;

export function InsightsPage() {
  const [logCount, setLogCount] = useState(0);
  const [correlations, setCorrelations] = useState<Correlation[]>([]);
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState(true);
  const proStatus = useAppStore((s) => s.proStatus);
  const isPro = proStatus !== "free";

  const loadData = useCallback(async () => {
    const count = await getSleepLogCount();
    setLogCount(count);

    if (count >= REQUIRED_DAYS) {
      const logs = await getRecentLogs(90);
      const habits = await getAllHabits();
      const corrs = computeHabitCorrelations(logs, habits);
      setCorrelations(corrs);
      setInsights(generateInsights(corrs, logs));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="space-y-4 pt-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-40 w-full" />
        <Skeleton className="h-32 w-full" />
        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (logCount < REQUIRED_DAYS) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        <PageHeader
          title="Insights"
          subtitle="AI-powered sleep pattern analysis"
        />
        <ProgressIndicator
          currentDays={logCount}
          requiredDays={REQUIRED_DAYS}
        />
        <Card className="space-y-3 text-center">
          <Sparkles className="mx-auto size-8 text-lavender-light" />
          <h3 className="font-semibold text-moonlight">
            Keep logging!
          </h3>
          <p className="text-sm text-mist">
            Log your sleep for {REQUIRED_DAYS} days and DreamLog will discover
            patterns between your habits and sleep quality.
          </p>
        </Card>
      </motion.div>
    );
  }

  const freeInsights = insights.slice(0, 2);
  const proInsights = insights.slice(2);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <PageHeader
        title="Insights"
        subtitle={`Based on ${logCount} nights of data`}
        action={
          isPro ? (
            <Badge variant="premium">
              <Lock className="size-3" />
              Pro
            </Badge>
          ) : undefined
        }
      />

      {correlations.length > 0 && (
        <Card className="space-y-3">
          <h3 className="text-sm font-medium text-mist">
            Habit Correlations
          </h3>
          <CorrelationBars correlations={correlations} />
        </Card>
      )}

      <div className="space-y-3">
        {freeInsights.map((insight) => (
          <InsightCard key={insight.id} insight={insight} />
        ))}
      </div>

      {!isPro && proInsights.length > 0 && (
        <LockedInsight count={proInsights.length} />
      )}

      {isPro && (
        <div className="space-y-3">
          {proInsights.map((insight) => (
            <InsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
