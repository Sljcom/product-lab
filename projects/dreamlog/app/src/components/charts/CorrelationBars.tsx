import { useMemo } from "react";
import { motion } from "framer-motion";
import * as LucideIcons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { Correlation } from "@/types/insight";

interface CorrelationBarsProps {
  correlations: Correlation[];
  maxItems?: number;
}

function getIcon(iconName: string): LucideIcon {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;
  return icons[iconName] ?? LucideIcons.Circle;
}

export function CorrelationBars({
  correlations,
  maxItems = 6,
}: CorrelationBarsProps) {
  const sorted = useMemo(
    () =>
      [...correlations]
        .sort(
          (a, b) => Math.abs(b.coefficient) - Math.abs(a.coefficient)
        )
        .slice(0, maxItems),
    [correlations, maxItems]
  );

  if (sorted.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-8 text-center">
        <Sparkles className="size-8 text-mist/40" />
        <p className="text-sm text-mist">
          Not enough data for correlations yet
        </p>
        <p className="text-xs text-mist/60">
          Log at least 7 nights to see habit insights
        </p>
      </div>
    );
  }

  const maxCoefficient = Math.max(
    ...sorted.map((c) => Math.abs(c.coefficient)),
    0.01
  );

  return (
    <div className="space-y-3">
      {sorted.map((corr, index) => {
        const Icon = getIcon(corr.habitIcon);
        const absCoeff = Math.abs(corr.coefficient);
        const barPercent = (absCoeff / maxCoefficient) * 100;
        const isPositive = corr.direction === "positive";
        const barOpacity = 0.4 + corr.confidence * 0.6;

        return (
          <motion.div
            key={corr.habitId}
            className="group"
            initial={{ opacity: 0, x: isPositive ? -12 : 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.35,
              delay: index * 0.06,
              ease: "easeOut",
            }}
          >
            <div className="mb-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className={cn(
                    "flex size-6 items-center justify-center rounded-lg transition-colors",
                    isPositive ? "bg-teal/10" : "bg-rose-soft/10"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-3.5",
                      isPositive ? "text-teal" : "text-rose-soft"
                    )}
                  />
                </div>
                <span className="text-sm font-medium text-moonlight">
                  {corr.habitName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "text-xs font-bold tabular-nums",
                    isPositive ? "text-teal" : "text-coral"
                  )}
                >
                  {isPositive ? "+" : ""}
                  {corr.coefficient.toFixed(2)}
                </span>
                <span
                  className="text-[10px] text-mist/60"
                  title={`${Math.round(corr.confidence * 100)}% confidence`}
                >
                  {Math.round(corr.confidence * 100)}%
                </span>
              </div>
            </div>

            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-dusk-light/60">
              <motion.div
                className={cn(
                  "absolute inset-y-0 rounded-full",
                  isPositive
                    ? "left-0 bg-gradient-to-r from-teal-dark to-teal"
                    : "right-0 bg-gradient-to-l from-coral to-rose-soft"
                )}
                initial={{ width: 0 }}
                animate={{ width: `${barPercent}%` }}
                transition={{
                  duration: 0.6,
                  delay: 0.1 + index * 0.06,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                style={{ opacity: barOpacity }}
              />
            </div>

            <p className="mt-1 text-[11px] leading-tight text-mist/70 opacity-0 transition-opacity group-hover:opacity-100">
              {corr.description}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
