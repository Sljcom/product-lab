import clsx from "clsx";
import type { FeedSort, MoodTag } from "@/types/palette";
import { MOOD_TAGS } from "@/lib/constants";

interface FilterBarProps {
  sort: FeedSort;
  tagFilter: string | null;
  onSortChange: (sort: FeedSort) => void;
  onTagChange: (tag: string | null) => void;
}

const SORTS: { value: FeedSort; label: string }[] = [
  { value: "trending", label: "Trending" },
  { value: "newest", label: "Newest" },
  { value: "popular", label: "Popular" },
];

function FilterBar({ sort, tagFilter, onSortChange, onTagChange }: FilterBarProps) {
  return (
    <div className="space-y-3">
      <div className="flex gap-1 rounded-lg border border-border bg-surface-elevated p-0.5">
        {SORTS.map((s) => (
          <button
            key={s.value}
            onClick={() => onSortChange(s.value)}
            className={clsx(
              "flex-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
              sort === s.value
                ? "bg-surface text-text-primary shadow-sm"
                : "text-text-secondary hover:text-text-primary"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onTagChange(null)}
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-medium transition-colors",
            tagFilter === null
              ? "bg-accent text-white"
              : "border border-border text-text-secondary hover:bg-surface-elevated"
          )}
        >
          All
        </button>
        {MOOD_TAGS.map((tag: MoodTag) => (
          <button
            key={tag}
            onClick={() => onTagChange(tagFilter === tag ? null : tag)}
            className={clsx(
              "rounded-full px-3 py-1 text-xs font-medium capitalize transition-colors",
              tagFilter === tag
                ? "bg-accent text-white"
                : "border border-border text-text-secondary hover:bg-surface-elevated"
            )}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
