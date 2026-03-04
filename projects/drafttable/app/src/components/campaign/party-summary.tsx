import { Users, Shield, Swords } from "lucide-react";
import clsx from "clsx";

interface PartySummaryProps {
  partySize: number | null;
  averageLevel: number | null;
  classes: string[];
  compact?: boolean;
}

export function PartySummary({
  partySize,
  averageLevel,
  classes,
  compact = false,
}: PartySummaryProps) {
  const hasData = partySize != null || averageLevel != null || classes.length > 0;

  if (!hasData) {
    return (
      <p className="text-sm text-surface-400 italic">No party details set</p>
    );
  }

  return (
    <div
      className={clsx(
        "flex flex-wrap gap-3",
        compact ? "gap-2 text-xs" : "gap-3 text-sm"
      )}
    >
      {partySize != null && (
        <div className="flex items-center gap-1.5 text-surface-600">
          <Users className={clsx(compact ? "size-3" : "size-4")} />
          <span>
            {partySize} {partySize === 1 ? "player" : "players"}
          </span>
        </div>
      )}

      {averageLevel != null && (
        <div className="flex items-center gap-1.5 text-surface-600">
          <Shield className={clsx(compact ? "size-3" : "size-4")} />
          <span>Level {averageLevel}</span>
        </div>
      )}

      {classes.length > 0 && (
        <div className="flex items-center gap-1.5 text-surface-600">
          <Swords className={clsx(compact ? "size-3" : "size-4")} />
          <span>{classes.join(", ")}</span>
        </div>
      )}
    </div>
  );
}
