import { CATEGORY_CONFIG } from "@/types";
import type { ContentCategory } from "@/types";

interface BadgeProps {
  category: ContentCategory;
}

export function Badge({ category }: BadgeProps) {
  const config = CATEGORY_CONFIG[category];
  return (
    <span
      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{
        backgroundColor: `${config.color}15`,
        color: config.color,
      }}
    >
      {config.icon} {config.label}
    </span>
  );
}
