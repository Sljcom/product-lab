"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import {
  Wand2,
  Palette,
  Eraser,
  Zap,
  RefreshCw,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";

interface UsageData {
  used: { generate: number; style_transfer: number; remove_bg: number };
  limits: { generate: number; style_transfer: number; remove_bg: number };
}

type AIFeature = "generate" | "style_transfer" | "remove_bg";

interface AIUsageTrackerProps {
  /** Which feature to highlight. Shows all features in expanded view. */
  highlight?: AIFeature;
  /** Compact mode shows only the highlighted feature as an inline badge */
  compact?: boolean;
}

const FEATURE_CONFIG: Record<
  AIFeature,
  {
    label: string;
    shortLabel: string;
    icon: typeof Wand2;
    note?: string;
  }
> = {
  generate: {
    label: "AI Generations",
    shortLabel: "Generations",
    icon: Wand2,
    note: "Shared between AI Create & AI Remix",
  },
  style_transfer: {
    label: "Style Transfers",
    shortLabel: "Styles",
    icon: Palette,
  },
  remove_bg: {
    label: "Background Removals",
    shortLabel: "BG Remove",
    icon: Eraser,
  },
};

function getStatusColor(used: number, limit: number) {
  const ratio = used / limit;
  if (ratio >= 1) return "red";
  if (ratio >= 0.8) return "amber";
  return "green";
}

function UsageBar({
  used,
  limit,
  feature,
  showNote,
}: {
  used: number;
  limit: number;
  feature: AIFeature;
  showNote?: boolean;
}) {
  const config = FEATURE_CONFIG[feature];
  const remaining = Math.max(0, limit - used);
  const ratio = Math.min(used / limit, 1);
  const color = getStatusColor(used, limit);
  const Icon = config.icon;
  const isExhausted = remaining === 0;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Icon
            className={clsx(
              "h-3.5 w-3.5",
              isExhausted
                ? "text-red-500 dark:text-red-400"
                : "text-gray-500 dark:text-gray-400"
            )}
          />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            {config.label}
          </span>
        </div>
        <span
          className={clsx(
            "text-xs font-semibold tabular-nums",
            color === "red" && "text-red-600 dark:text-red-400",
            color === "amber" && "text-amber-600 dark:text-amber-400",
            color === "green" && "text-gray-600 dark:text-gray-400"
          )}
        >
          {remaining}/{limit} left
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
        <motion.div
          className={clsx(
            "h-full rounded-full",
            color === "red" && "bg-red-500",
            color === "amber" && "bg-amber-500",
            color === "green" && "bg-brand-500"
          )}
          initial={{ width: 0 }}
          animate={{ width: `${ratio * 100}%` }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        />
      </div>

      {showNote && config.note && (
        <p className="text-[10px] text-gray-400 dark:text-gray-500">
          {config.note}
        </p>
      )}
    </div>
  );
}

function CompactBadge({
  used,
  limit,
  feature,
}: {
  used: number;
  limit: number;
  feature: AIFeature;
}) {
  const remaining = Math.max(0, limit - used);
  const color = getStatusColor(used, limit);
  const Icon = FEATURE_CONFIG[feature].icon;
  const isExhausted = remaining === 0;

  if (isExhausted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 dark:border-red-800 dark:bg-red-950/40"
      >
        <AlertTriangle className="h-3.5 w-3.5 text-red-500 dark:text-red-400" />
        <span className="text-xs font-medium text-red-700 dark:text-red-300">
          Daily limit reached — resets at midnight UTC
        </span>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        "flex items-center gap-1.5 rounded-full px-2.5 py-1",
        color === "amber"
          ? "bg-amber-50 dark:bg-amber-950/30"
          : "bg-gray-50 dark:bg-gray-800/50"
      )}
    >
      <Icon className="h-3 w-3 text-gray-400 dark:text-gray-500" />
      <span
        className={clsx(
          "text-[11px] font-medium tabular-nums",
          color === "amber"
            ? "text-amber-700 dark:text-amber-300"
            : "text-gray-500 dark:text-gray-400"
        )}
      >
        {remaining} of {limit} left today
      </span>
      {color === "amber" && (
        <Zap className="h-2.5 w-2.5 text-amber-500 dark:text-amber-400" />
      )}
    </motion.div>
  );
}

export function AIUsageTracker({
  highlight,
  compact = false,
}: AIUsageTrackerProps) {
  const [data, setData] = useState<UsageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  const fetchUsage = useCallback(async () => {
    try {
      const res = await fetch("/api/ai/usage");
      if (res.ok) {
        const json = (await res.json()) as UsageData;
        setData(json);
      }
    } catch {
      // Silently fail — usage tracker is informational, not critical
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsage();
  }, [fetchUsage]);

  // Re-fetch when the component regains visibility or AI usage changes
  useEffect(() => {
    const handleRefresh = () => {
      fetchUsage();
    };
    window.addEventListener("focus", handleRefresh);
    window.addEventListener("ai-usage-changed", handleRefresh);
    return () => {
      window.removeEventListener("focus", handleRefresh);
      window.removeEventListener("ai-usage-changed", handleRefresh);
    };
  }, [fetchUsage]);

  if (loading || !data) return null;

  // Compact mode — just show a badge for the highlighted feature
  if (compact && highlight) {
    return (
      <CompactBadge
        used={data.used[highlight]}
        limit={data.limits[highlight]}
        feature={highlight}
      />
    );
  }

  // Full view — collapsible card with all features
  const features: AIFeature[] = ["generate", "style_transfer", "remove_bg"];
  const totalUsed = features.reduce((sum, f) => sum + data.used[f], 0);
  const totalLimit = features.reduce((sum, f) => sum + data.limits[f], 0);
  const anyExhausted = features.some((f) => data.used[f] >= data.limits[f]);

  return (
    <div
      className={clsx(
        "rounded-lg border transition-colors",
        anyExhausted
          ? "border-amber-200 bg-amber-50/50 dark:border-amber-800/50 dark:bg-amber-950/20"
          : "border-gray-200 bg-gray-50/50 dark:border-gray-700 dark:bg-gray-800/30"
      )}
    >
      {/* Summary row — always visible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-3 py-2.5"
      >
        <div className="flex items-center gap-2">
          <Zap
            className={clsx(
              "h-3.5 w-3.5",
              anyExhausted
                ? "text-amber-500 dark:text-amber-400"
                : "text-brand-500 dark:text-brand-400"
            )}
          />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">
            AI Credits
          </span>
          <span className="text-[10px] tabular-nums text-gray-400 dark:text-gray-500">
            {totalUsed}/{totalLimit} used today
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLoading(true);
              fetchUsage();
            }}
            className="rounded p-0.5 text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
            aria-label="Refresh usage data"
            title="Refresh"
          >
            <RefreshCw className={clsx("h-3 w-3", loading && "animate-spin")} />
          </button>
          <ChevronDown
            className={clsx(
              "h-3.5 w-3.5 text-gray-400 transition-transform dark:text-gray-500",
              expanded && "rotate-180"
            )}
          />
        </div>
      </button>

      {/* Expanded details */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-3 border-t border-gray-200 px-3 pb-3 pt-2.5 dark:border-gray-700">
              {features.map((feature) => (
                <UsageBar
                  key={feature}
                  used={data.used[feature]}
                  limit={data.limits[feature]}
                  feature={feature}
                  showNote={feature === highlight || feature === "generate"}
                />
              ))}
              <p className="text-[10px] text-gray-400 dark:text-gray-500">
                Limits reset daily at midnight UTC
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Re-export a callback to refresh usage data from outside.
 * AI tools call this after successful generation to update the counter.
 */
export function useRefreshAIUsage() {
  const [, setTick] = useState(0);

  const refresh = useCallback(() => {
    // Trigger a re-render by updating tick, which causes the tracker to refetch
    setTick((t) => t + 1);
    // Also dispatch a custom event so all mounted trackers refresh
    window.dispatchEvent(new CustomEvent("ai-usage-changed"));
  }, []);

  return refresh;
}
