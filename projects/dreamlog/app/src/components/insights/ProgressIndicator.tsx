import { motion } from "framer-motion";
import { MoonPhases } from "@/components/illustrations/MoonPhases";
import { cn } from "@/lib/utils/cn";

interface ProgressIndicatorProps {
  currentDays: number;
  requiredDays?: number;
  className?: string;
}

export function ProgressIndicator({
  currentDays,
  requiredDays = 14,
  className,
}: ProgressIndicatorProps) {
  const progress = Math.min(currentDays / requiredDays, 1);
  const percent = Math.round(progress * 100);
  const remaining = Math.max(requiredDays - currentDays, 0);
  const isComplete = currentDays >= requiredDays;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "flex flex-col items-center space-y-5 rounded-2xl bg-dusk p-6",
        className
      )}
    >
      {/* Moon phases illustration */}
      <MoonPhases progress={progress} className="h-16 w-56" />

      {/* Day counter */}
      <div className="text-center">
        <p className="text-lg font-bold text-moonlight">
          Day{" "}
          <span className="text-lavender-light">{currentDays}</span>
          {" "}of {requiredDays}
        </p>
        <p className="mt-1 text-sm text-mist">
          {isComplete
            ? "Your insights are ready!"
            : `Keep logging to unlock your first insights!`}
        </p>
        {!isComplete && (
          <p className="mt-0.5 text-xs text-mist/50">
            {remaining} more {remaining === 1 ? "day" : "days"} to go
          </p>
        )}
      </div>

      {/* Horizontal progress bar */}
      <div className="w-full max-w-xs">
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-dusk-light">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percent}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="h-full rounded-full bg-lavender"
          />
        </div>
        <div className="mt-1 flex justify-between text-xs tabular-nums text-mist/40">
          <span>0</span>
          <span>{requiredDays}</span>
        </div>
      </div>
    </motion.div>
  );
}
