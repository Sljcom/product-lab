import { Zap } from "lucide-react";

interface XPBadgeProps {
  xp: number;
}

export function XPBadge({ xp }: XPBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-accent-400/20 px-2.5 py-0.5 text-sm font-bold text-accent-600">
      <Zap className="size-3.5 fill-current" />
      {xp.toLocaleString()} XP
    </span>
  );
}
