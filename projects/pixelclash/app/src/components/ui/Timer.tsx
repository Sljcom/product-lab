import { cn } from "@/lib/utils";
import { TIMER_WARNING_AT, TIMER_CRITICAL_AT } from "@/lib/constants";

interface TimerProps {
  seconds: number;
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Timer({ seconds, showLabel = false, size = "md" }: TimerProps) {
  const isWarning = seconds <= TIMER_WARNING_AT && seconds > TIMER_CRITICAL_AT;
  const isCritical = seconds <= TIMER_CRITICAL_AT;
  const display = seconds >= 60 ? `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}` : `${seconds}`;

  return (
    <div className="flex flex-col items-center gap-1">
      {showLabel && <span className="text-xs text-ash font-sans uppercase tracking-wider">Time</span>}
      <span
        className={cn(
          "font-pixel tabular-nums",
          { sm: "text-sm", md: "text-xl", lg: "text-4xl" }[size],
          isCritical && "animate-timer-critical",
          isWarning && "animate-timer-warning",
          !isWarning && !isCritical && "text-white"
        )}
        role="timer" aria-live="off" aria-label={`${seconds} seconds remaining`}
      >
        {display}
      </span>
    </div>
  );
}
