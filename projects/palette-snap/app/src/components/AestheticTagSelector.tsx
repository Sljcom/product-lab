import clsx from "clsx";
import type { AestheticTag } from "@/types/supabase";

const AESTHETIC_TAGS: { value: AestheticTag; label: string; icon: string }[] = [
  { value: "warm-artisan", label: "Warm Artisan", icon: "◇" },
  { value: "minimal-tech", label: "Minimal Tech", icon: "⬡" },
  { value: "bold-playful", label: "Bold Playful", icon: "◉" },
  { value: "professional-clean", label: "Professional", icon: "◻" },
  { value: "natural-organic", label: "Natural Organic", icon: "◈" },
];

interface AestheticTagSelectorProps {
  value: AestheticTag | null;
  onChange: (tag: AestheticTag | null) => void;
}

export function AestheticTagSelector({
  value,
  onChange,
}: AestheticTagSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {AESTHETIC_TAGS.map((tag) => (
        <button
          key={tag.value}
          onClick={() => onChange(value === tag.value ? null : tag.value)}
          className={clsx(
            "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150",
            value === tag.value
              ? "bg-plum-800 text-white shadow-sm"
              : "bg-white border border-fog text-ash hover:border-plum-200 hover:text-plum-800"
          )}
        >
          <span className="text-xs" aria-hidden="true">{tag.icon}</span>
          {tag.label}
        </button>
      ))}
    </div>
  );
}
