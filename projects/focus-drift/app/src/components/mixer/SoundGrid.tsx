import { useState, useMemo, useRef, useCallback } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { Star, Search, X } from "lucide-react";
import SoundTile from "./SoundTile";
import { SOUND_CATALOG, CATEGORIES } from "@/lib/sounds";
import { useMixerStore } from "@/stores/mixerStore";
import { useSoundPreview } from "@/hooks/useSoundPreview";
import { CATEGORY_BG_SOLID } from "@/lib/categoryColors";
import type { SoundCategory } from "@/types";

type FilterCategory = SoundCategory | "all" | "favorites";

function getGridColumns(gridEl: HTMLElement): number {
  const style = getComputedStyle(gridEl);
  const templateCols = style.gridTemplateColumns;
  if (templateCols && templateCols !== "none") {
    return templateCols.split(" ").length;
  }
  return 2;
}

function FavoritesEmptyIllustration() {
  return (
    <svg
      viewBox="0 0 200 140"
      className="mx-auto w-40 text-text-muted dark:text-[#9CA3AF]"
      fill="none"
      aria-hidden="true"
    >
      {/* Sound tile outlines */}
      <rect x="30" y="40" width="56" height="50" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
      <rect x="114" y="40" width="56" height="50" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
      <rect x="72" y="55" width="56" height="50" rx="8" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
      {/* Sound wave icon on center tile */}
      <path
        d="M92 72 Q95 66 98 72 Q101 78 104 72"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      {/* Star above center tile — the "favorite" action */}
      <path
        d="M100 22 L102.5 30 L111 30 L104.5 35 L107 43 L100 38 L93 43 L95.5 35 L89 30 L97.5 30Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        className="text-secondary dark:text-[#F0C75E]"
        opacity="0.5"
      />
      {/* Dashed arrow from star to center tile */}
      <line
        x1="100" y1="44" x2="100" y2="53"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="3 2"
        opacity="0.25"
      />
      {/* Small sound waves on side tiles */}
      <circle cx="58" cy="65" r="5" stroke="currentColor" strokeWidth="1" opacity="0.15" />
      <circle cx="142" cy="65" r="5" stroke="currentColor" strokeWidth="1" opacity="0.15" />
    </svg>
  );
}

function SearchEmptyIllustration() {
  return (
    <svg
      viewBox="0 0 200 140"
      className="mx-auto w-40 text-text-muted dark:text-[#9CA3AF]"
      fill="none"
      aria-hidden="true"
    >
      {/* Sound tile outlines (faded, behind the magnifier) */}
      <rect x="25" y="50" width="45" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
      <rect x="78" y="50" width="45" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
      <rect x="131" y="50" width="45" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" opacity="0.15" />
      {/* Magnifying glass */}
      <circle
        cx="100"
        cy="55"
        r="22"
        stroke="currentColor"
        strokeWidth="2.5"
        opacity="0.5"
      />
      <line
        x1="116"
        y1="71"
        x2="132"
        y2="87"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Question mark inside magnifier */}
      <text
        x="100"
        y="62"
        textAnchor="middle"
        fontSize="20"
        fontWeight="600"
        fill="currentColor"
        opacity="0.3"
        fontFamily="system-ui, sans-serif"
      >
        ?
      </text>
    </svg>
  );
}


function SoundGrid() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedIndex, setFocusedIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const favorites = useMixerStore((s) => s.favorites);
  const sounds = useMixerStore((s) => s.sounds);
  const { schedulePreview, cancelPreview } = useSoundPreview();

  const isSearching = searchQuery.trim().length > 0;

  const filteredSounds = useMemo(() => {
    let result =
      activeCategory === "all"
        ? SOUND_CATALOG
        : activeCategory === "favorites"
          ? SOUND_CATALOG.filter((s) => favorites.includes(s.id))
          : SOUND_CATALOG.filter((s) => s.category === activeCategory);

    if (isSearching) {
      const query = searchQuery.trim().toLowerCase();
      result = result.filter((s) =>
        s.name.toLowerCase().includes(query) ||
        s.category.toLowerCase().includes(query)
      );
    }

    return result;
  }, [activeCategory, favorites, searchQuery, isSearching]);

  // Clamp focused index so it never exceeds the filtered list
  const clampedFocusIndex = filteredSounds.length > 0
    ? Math.min(focusedIndex, filteredSounds.length - 1)
    : 0;

  const clearSearch = useCallback(() => {
    setSearchQuery("");
    searchInputRef.current?.focus();
  }, []);

  // Count active sounds per category for tab badges
  const activeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: 0 };
    for (const sound of SOUND_CATALOG) {
      const state = sounds[sound.id];
      if (state?.active) {
        counts["all"] = (counts["all"] ?? 0) + 1;
        counts[sound.category] = (counts[sound.category] ?? 0) + 1;
      }
    }
    return counts;
  }, [sounds]);

  const focusTile = useCallback((index: number) => {
    const grid = gridRef.current;
    if (!grid) return;
    const tiles = grid.querySelectorAll<HTMLElement>("[data-sound-tile]");
    const tile = tiles[index];
    if (tile) {
      tile.focus();
      setFocusedIndex(index);
    }
  }, []);

  const handleGridKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      const grid = gridRef.current;
      if (!grid) return;

      const total = filteredSounds.length;
      if (total === 0) return;

      const cols = getGridColumns(grid);
      let nextIndex = clampedFocusIndex;

      switch (e.key) {
        case "ArrowRight":
          e.preventDefault();
          nextIndex = clampedFocusIndex + 1 < total ? clampedFocusIndex + 1 : clampedFocusIndex;
          break;
        case "ArrowLeft":
          e.preventDefault();
          nextIndex = clampedFocusIndex - 1 >= 0 ? clampedFocusIndex - 1 : clampedFocusIndex;
          break;
        case "ArrowDown":
          e.preventDefault();
          nextIndex = clampedFocusIndex + cols < total ? clampedFocusIndex + cols : clampedFocusIndex;
          break;
        case "ArrowUp":
          e.preventDefault();
          nextIndex = clampedFocusIndex - cols >= 0 ? clampedFocusIndex - cols : clampedFocusIndex;
          break;
        case "Home":
          e.preventDefault();
          nextIndex = 0;
          break;
        case "End":
          e.preventDefault();
          nextIndex = total - 1;
          break;
        default:
          return;
      }

      if (nextIndex !== clampedFocusIndex) {
        focusTile(nextIndex);
      }
    },
    [clampedFocusIndex, filteredSounds.length, focusTile]
  );

  return (
    <div>
      {/* Search and category tabs row */}
      <div className="mb-6 flex items-center gap-3">
        {/* Search input */}
        <div className="relative w-40 shrink-0 sm:w-48">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-text-muted dark:text-[#9CA3AF]" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sounds..."
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setSearchQuery("");
                searchInputRef.current?.blur();
              }
            }}
            className={clsx(
              "w-full rounded-lg border bg-transparent py-2 pl-8 pr-7 font-heading text-sm outline-none transition-colors",
              "placeholder:text-text-muted dark:placeholder:text-[#9CA3AF]/60",
              isSearching
                ? "border-primary/40 text-text-primary dark:border-[#2DD4A8]/40 dark:text-[#EDEDEF]"
                : "border-border text-text-secondary dark:border-[#2E2E36] dark:text-[#9CA3AF]",
              "focus-visible:border-primary dark:focus-visible:border-[#2DD4A8]"
            )}
            aria-label="Search sounds by name"
          />
          {isSearching && (
            <button
              onClick={clearSearch}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-text-muted transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              aria-label="Clear search"
            >
              <X className="size-3" />
            </button>
          )}
        </div>

        {/* Category tabs */}
        <div className="flex min-w-0 gap-2 overflow-x-auto pb-2">
        <button
          onClick={() => setActiveCategory("all")}
          className={clsx(
            "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 font-heading text-sm font-medium transition-colors",
            activeCategory === "all"
              ? "bg-primary text-white dark:bg-[#2DD4A8] dark:text-[#141418]"
              : "bg-surface-hover text-text-secondary hover:text-text-primary dark:bg-[#28282F] dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
          )}
        >
          All
          {(activeCounts["all"] ?? 0) > 0 && (
            <span
              className={clsx(
                "inline-flex size-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums",
                activeCategory === "all"
                  ? "bg-white/20 text-white dark:bg-[#141418]/20 dark:text-[#141418]"
                  : "bg-primary/15 text-primary dark:bg-[#2DD4A8]/15 dark:text-[#2DD4A8]"
              )}
            >
              {activeCounts["all"]}
            </span>
          )}
        </button>
        {favorites.length > 0 && (
          <button
            onClick={() => setActiveCategory("favorites")}
            className={clsx(
              "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 font-heading text-sm font-medium transition-colors",
              activeCategory === "favorites"
                ? "bg-secondary text-white dark:bg-[#F0C75E] dark:text-[#141418]"
                : "bg-surface-hover text-text-secondary hover:text-text-primary dark:bg-[#28282F] dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
            )}
          >
            <Star className="size-3.5" fill="currentColor" strokeWidth={0} />
            Favorites
          </button>
        )}
        {CATEGORIES.filter((cat) => cat.id !== "all").map((cat) => {
          const count = activeCounts[cat.id] ?? 0;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={clsx(
                "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 font-heading text-sm font-medium transition-colors",
                activeCategory === cat.id
                  ? "bg-primary text-white dark:bg-[#2DD4A8] dark:text-[#141418]"
                  : "bg-surface-hover text-text-secondary hover:text-text-primary dark:bg-[#28282F] dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
              )}
            >
              {cat.label}
              {count > 0 && (
                <span
                  className={clsx(
                    "inline-flex size-5 items-center justify-center rounded-full text-[10px] font-bold tabular-nums",
                    activeCategory === cat.id
                      ? "bg-white/20 text-white dark:bg-[#141418]/20 dark:text-[#141418]"
                      : clsx(CATEGORY_BG_SOLID[cat.id as SoundCategory], "text-white")
                  )}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
        </div>
      </div>

      {/* Search results info */}
      {isSearching && (
        <p className="mb-3 text-xs text-text-muted dark:text-[#9CA3AF]">
          {filteredSounds.length === 0
            ? `No sounds matching "${searchQuery.trim()}"`
            : `${filteredSounds.length} sound${filteredSounds.length !== 1 ? "s" : ""} matching "${searchQuery.trim()}"`}
        </p>
      )}

      {/* Sound tiles grid — arrow keys navigate between tiles */}
      <motion.div
        ref={gridRef}
        role="grid"
        aria-label="Sound tiles"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
        key={`${activeCategory}-${searchQuery.trim()}`}
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.04 } },
        }}
        onKeyDown={handleGridKeyDown}
      >
        {filteredSounds.map((sound, i) => (
          <motion.div
            key={sound.id}
            role="gridcell"
            data-sound-tile
            tabIndex={i === clampedFocusIndex ? 0 : -1}
            onFocus={() => setFocusedIndex(i)}
            variants={{
              hidden: { opacity: 0, y: 8 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <SoundTile sound={sound} onPreviewStart={schedulePreview} onPreviewStop={cancelPreview} />
          </motion.div>
        ))}
      </motion.div>

      {isSearching && filteredSounds.length === 0 && (
        <div className="py-12 text-center">
          <SearchEmptyIllustration />
          <p className="mt-4 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            No sounds found
          </p>
          <p className="mt-1 text-sm text-text-secondary dark:text-[#9CA3AF]">
            Try a different search term, or{" "}
            <button onClick={clearSearch} className="text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary dark:text-[#2DD4A8]">
              clear the search
            </button>
            .
          </p>
        </div>
      )}

      {activeCategory === "favorites" && filteredSounds.length === 0 && !isSearching && (
        <div className="py-12 text-center">
          <FavoritesEmptyIllustration />
          <p className="mt-4 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            No favorites yet
          </p>
          <p className="mt-1 text-sm text-text-secondary dark:text-[#9CA3AF]">
            Click the star on any sound tile to add it here for quick access.
          </p>
        </div>
      )}
    </div>
  );
}

export default SoundGrid;
