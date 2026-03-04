import { useMemo } from "react";
import { motion, type Variants } from "framer-motion";
import { Link2, Sparkles, TrendingUp } from "lucide-react";
import { InsightCard } from "./InsightCard";
import { cn } from "@/lib/utils/cn";
import type { Insight } from "@/types/insight";

interface InsightListProps {
  insights: Insight[];
  className?: string;
}

interface InsightGroup {
  type: Insight["type"];
  label: string;
  icon: typeof Link2;
  items: Insight[];
}

const GROUP_ORDER: Insight["type"][] = [
  "correlation",
  "recommendation",
  "trend",
];

const GROUP_META: Record<
  Insight["type"],
  { label: string; icon: typeof Link2 }
> = {
  correlation: { label: "Correlations", icon: Link2 },
  recommendation: { label: "Recommendations", icon: Sparkles },
  trend: { label: "Trends", icon: TrendingUp },
};

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.3,
      ease: "easeOut" as const,
    },
  },
};

export function InsightList({ insights, className }: InsightListProps) {
  const groups = useMemo<InsightGroup[]>(() => {
    return GROUP_ORDER.map((type) => ({
      type,
      ...GROUP_META[type],
      items: insights.filter((i) => i.type === type),
    })).filter((g) => g.items.length > 0);
  }, [insights]);

  if (insights.length === 0) {
    return (
      <div className="py-8 text-center">
        <p className="text-sm text-mist">No insights available yet.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-6", className)}>
      {groups.map((group) => {
        const GroupIcon = group.icon;
        return (
          <div key={group.type} className="space-y-3">
            {/* Section header */}
            <div className="flex items-center gap-2">
              <GroupIcon className="size-4 text-mist" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-mist">
                {group.label}
              </h3>
              <span className="text-xs tabular-nums text-mist/50">
                ({group.items.length})
              </span>
            </div>

            {/* Insight cards with staggered animation */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-3"
            >
              {group.items.map((insight) => (
                <motion.div key={insight.id} variants={itemVariants}>
                  <InsightCard insight={insight} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
