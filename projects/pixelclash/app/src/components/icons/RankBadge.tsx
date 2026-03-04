import { RANK_DISPLAY } from "@/lib/rank";
import type { RankTier } from "@/types/user";

interface RankBadgeProps {
  tier: RankTier;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function RankBadge({ tier, size = "md", showLabel = true }: RankBadgeProps) {
  const rankInfo = RANK_DISPLAY[tier];
  const color = rankInfo?.color ?? "#C0C0C0";
  const label = rankInfo?.label ?? tier;
  const px = { sm: 20, md: 28, lg: 40 }[size] ?? 28;
  const textSize = { sm: "text-[7px]", md: "text-[9px]", lg: "text-[12px]" }[size] ?? "text-[9px]";

  return (
    <div className="flex items-center gap-1.5">
      <svg width={px} height={px} viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
        <rect x="12" y="2" width="8" height="4" fill={color} />
        <rect x="8" y="6" width="16" height="4" fill={color} />
        <rect x="4" y="10" width="24" height="4" fill={color} />
        <rect x="4" y="14" width="24" height="8" fill={color} opacity="0.7" />
        <rect x="8" y="22" width="16" height="4" fill={color} />
        <rect x="12" y="26" width="8" height="4" fill={color} />
        <rect x="14" y="12" width="4" height="4" fill="rgba(255,255,255,0.4)" />
      </svg>
      {showLabel && (
        <span className={`font-pixel ${textSize}`} style={{ color }}>{label}</span>
      )}
    </div>
  );
}
