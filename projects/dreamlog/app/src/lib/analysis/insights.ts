import type { SleepLog } from "@/types/sleep-log";
import type { Correlation, Insight } from "@/types/insight";
import { generateId } from "@/lib/utils/dates";

/**
 * Compute the average sleep quality from a list of logs.
 * Returns 0 if the list is empty.
 */
function averageQuality(logs: SleepLog[]): number {
  if (logs.length === 0) return 0;
  return logs.reduce((sum, l) => sum + l.sleepQuality, 0) / logs.length;
}

/**
 * Create a correlation-type insight from a significant habit correlation.
 */
function makeCorrelationInsight(corr: Correlation, now: string): Insight {
  const betterOrWorse =
    corr.direction === "positive" ? "improves" : "hurts";

  return {
    id: generateId(),
    type: "correlation",
    title: `${corr.habitName} ${betterOrWorse} your sleep`,
    description: corr.description,
    correlation: corr,
    generatedAt: now,
  };
}

/**
 * Create a recommendation-type insight with actionable advice based on a correlation.
 */
function makeRecommendationInsight(
  corr: Correlation,
  now: string
): Insight {
  const habitLower = corr.habitName.toLowerCase();

  if (corr.direction === "positive") {
    return {
      id: generateId(),
      type: "recommendation",
      title: `Keep up the ${habitLower}`,
      description:
        `Your data shows ${habitLower} has a positive effect on your sleep quality ` +
        `(r=${corr.coefficient.toFixed(2)}). Try to maintain this habit consistently ` +
        `for continued benefit.`,
      generatedAt: now,
    };
  }

  return {
    id: generateId(),
    type: "recommendation",
    title: `Consider reducing ${habitLower}`,
    description:
      `Your data suggests ${habitLower} may be negatively affecting your sleep ` +
      `(r=${corr.coefficient.toFixed(2)}). Consider reducing it or adjusting the timing ` +
      `to see if your sleep improves.`,
    generatedAt: now,
  };
}

/**
 * Create a trend insight comparing the most recent 7 days of logs against
 * the previous 7 days. Describes whether sleep quality is improving,
 * declining, or holding steady.
 */
function makeTrendInsight(logs: SleepLog[], now: string): Insight | null {
  if (logs.length < 3) return null;

  // Sort logs by date descending to partition into recent vs previous
  const sorted = [...logs].sort((a, b) => b.date.localeCompare(a.date));

  const recentLogs = sorted.slice(0, 7);
  const previousLogs = sorted.slice(7, 14);

  // Need at least some previous data to compare against
  if (previousLogs.length === 0) {
    return null;
  }

  const recentAvg = averageQuality(recentLogs);
  const previousAvg = averageQuality(previousLogs);
  const diff = recentAvg - previousAvg;
  const absDiff = Math.abs(diff);

  // Round for display
  const recentDisplay = recentAvg.toFixed(1);
  const previousDisplay = previousAvg.toFixed(1);

  let title: string;
  let description: string;

  if (absDiff < 0.3) {
    title = "Sleep quality holding steady";
    description =
      `Your average sleep quality over the last 7 entries (${recentDisplay}) is about the same ` +
      `as the previous 7 entries (${previousDisplay}). Consistency is good!`;
  } else if (diff > 0) {
    title = "Sleep quality is improving";
    description =
      `Your recent average sleep quality (${recentDisplay}) is up from ${previousDisplay} ` +
      `in the previous period. Whatever you are doing is working — keep it up!`;
  } else {
    title = "Sleep quality is declining";
    description =
      `Your recent average sleep quality (${recentDisplay}) is down from ${previousDisplay} ` +
      `in the previous period. Check your habits for recent changes that might explain this.`;
  }

  return {
    id: generateId(),
    type: "trend",
    title,
    description,
    generatedAt: now,
  };
}

/**
 * Generate actionable insights from habit correlations and sleep log data.
 *
 * Produces three types of insights:
 *
 * 1. **Correlation** insights: One per significant correlation where
 *    |coefficient| > 0.2 and confidence > 0.3.
 *
 * 2. **Recommendation** insights: Actionable advice for up to the top 2
 *    positive and top 2 negative correlations (using confidence > 0.3
 *    as the threshold).
 *
 * 3. **Trend** insight: A single insight comparing average sleep quality
 *    over the most recent 7 log entries vs the previous 7.
 */
export function generateInsights(
  correlations: Correlation[],
  logs: SleepLog[]
): Insight[] {
  const now = new Date().toISOString();
  const insights: Insight[] = [];

  // --- Correlation insights ---
  const significantCorrelations = correlations.filter(
    (c) => Math.abs(c.coefficient) > 0.2 && c.confidence > 0.3
  );

  for (const corr of significantCorrelations) {
    insights.push(makeCorrelationInsight(corr, now));
  }

  // --- Recommendation insights ---
  // Top 2 positive correlations with sufficient confidence
  const positives = correlations
    .filter((c) => c.direction === "positive" && c.confidence > 0.3)
    .slice(0, 2);

  for (const corr of positives) {
    insights.push(makeRecommendationInsight(corr, now));
  }

  // Top 2 negative correlations with sufficient confidence
  const negatives = correlations
    .filter((c) => c.direction === "negative" && c.confidence > 0.3)
    .slice(0, 2);

  for (const corr of negatives) {
    insights.push(makeRecommendationInsight(corr, now));
  }

  // --- Trend insight ---
  const trendInsight = makeTrendInsight(logs, now);
  if (trendInsight) {
    insights.push(trendInsight);
  }

  return insights;
}
