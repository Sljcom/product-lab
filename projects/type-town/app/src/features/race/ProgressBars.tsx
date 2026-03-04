import { motion } from "framer-motion";
import type { RaceParticipant } from "@/types/race";
import { cn } from "@/lib/utils";

interface ProgressBarsProps {
  participants: RaceParticipant[];
  localPlayerId: string;
}

function ProgressBars({ participants, localPlayerId }: ProgressBarsProps) {
  const sorted = [...participants].sort((a, b) => b.progress - a.progress);

  return (
    <div className="space-y-2">
      {sorted.map((p) => {
        const isLocal = p.id === localPlayerId;
        return (
          <div key={p.id} className="flex items-center gap-3">
            {/* Player name */}
            <div className={cn(
              "w-28 shrink-0 truncate text-sm font-medium",
              isLocal ? "text-brand-text" : "text-brand-text-secondary",
            )}>
              {p.displayName}
              {isLocal && " (you)"}
            </div>

            {/* Progress bar track */}
            <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-brand-elevated">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ backgroundColor: p.color }}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(p.progress * 100, 100)}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>

            {/* WPM badge */}
            <div className={cn(
              "w-16 shrink-0 text-right text-sm font-mono tabular-nums",
              isLocal ? "text-brand-accent" : "text-brand-text-muted",
            )}>
              {p.wpm > 0 ? `${p.wpm}` : "--"}
              <span className="text-xs ml-0.5">wpm</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ProgressBars;
