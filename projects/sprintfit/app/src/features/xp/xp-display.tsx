"use client";

import { ProgressBar } from "@/components/ui/progress-bar";
import { xpProgress } from "@/lib/utils";
import { Zap } from "lucide-react";

interface XpDisplayProps {
  xp: number;
  level: number;
  compact?: boolean;
}

export function XpDisplay({ xp, level, compact }: XpDisplayProps) {
  const progress = xpProgress(xp);

  if (compact) {
    return (
      <div className="flex items-center gap-1 text-sm">
        <Zap className="h-4 w-4 text-amber-500" />
        <span className="font-medium">Lv. {level}</span>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Zap className="h-5 w-5 text-amber-500" />
          <span className="font-semibold text-gray-900 dark:text-gray-100">
            Level {level}
          </span>
        </div>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {xp.toLocaleString()} XP
        </span>
      </div>
      <ProgressBar
        value={progress.current}
        max={progress.needed}
        color="amber"
      />
      <p className="text-xs text-gray-500 dark:text-gray-400">
        {progress.needed - progress.current} XP to Level {level + 1}
      </p>
    </div>
  );
}
