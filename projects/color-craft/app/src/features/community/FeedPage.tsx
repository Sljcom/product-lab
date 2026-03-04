import { useState } from "react";
import { motion } from "framer-motion";
import type { FeedSort } from "@/types/palette";
import { usePalettes } from "./usePalettes";
import PaletteCard from "./PaletteCard";
import FilterBar from "./FilterBar";

function FeedPage() {
  const [sort, setSort] = useState<FeedSort>("trending");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const { palettes, isLoading } = usePalettes(sort, tagFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary">
          Discover Palettes
        </h1>
        <p className="mt-1 text-sm text-text-secondary">
          Browse palettes created by the community
        </p>
      </div>

      <div className="mb-6">
        <FilterBar
          sort={sort}
          tagFilter={tagFilter}
          onSortChange={setSort}
          onTagChange={setTagFilter}
        />
      </div>

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-border bg-surface"
            >
              <div className="skeleton-shimmer h-28" />
              <div className="space-y-2 p-3">
                <div className="skeleton-shimmer h-4 w-3/4 rounded" />
                <div className="skeleton-shimmer h-3 w-1/2 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : palettes.length === 0 ? (
        <div className="flex flex-col items-center py-20 text-center">
          <svg viewBox="0 0 120 120" className="mb-4 h-24 w-24 text-text-muted">
            <circle cx="60" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" />
            <path d="M45 80 C45 70, 75 70, 75 80" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="48" cy="45" r="3" fill="currentColor" />
            <circle cx="72" cy="45" r="3" fill="currentColor" />
            <line x1="30" y1="100" x2="90" y2="100" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="108" x2="80" y2="108" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
          </svg>
          <h3 className="text-lg font-semibold text-text-primary">
            No palettes found
          </h3>
          <p className="mt-1 text-sm text-text-muted">
            No palettes match that filter yet. Be the first to create one!
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {palettes.map((palette, i) => (
            <PaletteCard key={palette.id} palette={palette} index={i} />
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default FeedPage;
