"use client";

import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import RadarSweep from "@/components/icons/RadarSweep";

interface ScanStep {
  label: string;
  status: "pending" | "running" | "done";
}

interface ScanProgressProps {
  steps: ScanStep[];
  tip?: string;
}

function ScanProgress({ steps, tip }: ScanProgressProps) {
  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <RadarSweep className="h-32 w-32" />

      <div className="w-full max-w-sm space-y-3">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className={cn(
                "flex h-6 w-6 items-center justify-center rounded-full",
                step.status === "done" && "bg-grade-a/20 text-grade-a",
                step.status === "running" && "bg-radar-600/20 text-radar-400",
                step.status === "pending" && "bg-surface-elevated text-text-muted",
              )}
            >
              {step.status === "done" && <Check size={14} />}
              {step.status === "running" && (
                <Loader2 size={14} className="animate-spin" />
              )}
              {step.status === "pending" && (
                <span className="h-1.5 w-1.5 rounded-full bg-current" />
              )}
            </div>
            <span
              className={cn(
                "text-sm",
                step.status === "done" && "text-text-secondary line-through",
                step.status === "running" && "font-medium text-text-primary",
                step.status === "pending" && "text-text-muted",
              )}
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-xs text-text-muted">
          This usually takes 30-90 seconds
        </p>
        {tip && (
          <p className="mt-2 max-w-xs text-xs italic text-text-muted">{tip}</p>
        )}
      </div>
    </div>
  );
}

export default ScanProgress;
