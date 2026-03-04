import clsx from "clsx";
import { getMoodConfig } from "@/lib/mood";
import type { MoodType } from "@/types/entry";

interface MoodBadgeProps {
  mood: MoodType;
  showEmoji?: boolean;
  size?: "sm" | "md";
}

function MoodBadge({ mood, showEmoji = true, size = "md" }: MoodBadgeProps) {
  const config = getMoodConfig(mood);
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 rounded-full font-medium",
        config.bgColor,
        config.color,
        {
          "px-2 py-0.5 text-xs": size === "sm",
          "px-3 py-1 text-sm": size === "md",
        }
      )}
    >
      {showEmoji && <span>{config.emoji}</span>}
      {config.label}
    </span>
  );
}

export default MoodBadge;
