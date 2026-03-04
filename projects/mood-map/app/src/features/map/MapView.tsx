import { useState, useMemo } from "react";
import { Plus, BarChart3, Clock, MapPin, Filter } from "lucide-react";
import { MoodMap } from "./MoodMap";
import { LogMoodSheet } from "./LogMoodSheet";
import { useLocalEntries } from "@/hooks/useLocalEntries";
import { useAppStore } from "@/store/appStore";
import { MOOD_CONFIG } from "@/types";
import type { MoodLevel, MoodEntry } from "@/types";

function filterEntriesByTime(entries: MoodEntry[], filter: string): MoodEntry[] {
  if (filter === "all") return entries;
  const days = filter === "7d" ? 7 : filter === "30d" ? 30 : 90;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return entries.filter((e) => new Date(e.createdAt) >= cutoff);
}

export function MapView() {
  const [logSheetOpen, setLogSheetOpen] = useState(false);
  const [moodFilterOpen, setMoodFilterOpen] = useState(false);
  const { entries, loading, addMoodEntry } = useLocalEntries();
  const { timeFilter, setTimeFilter, moodFilter, setMoodFilter } = useAppStore();

  const timeFiltered = useMemo(
    () => filterEntriesByTime(entries, timeFilter),
    [entries, timeFilter]
  );

  const filteredEntries = useMemo(
    () =>
      moodFilter === null
        ? timeFiltered
        : timeFiltered.filter((e) => moodFilter.includes(e.moodLevel)),
    [timeFiltered, moodFilter]
  );

  const entriesWithLocation = filteredEntries.filter(
    (e) => e.lat !== null && e.lng !== null
  );

  function toggleMoodLevel(level: MoodLevel) {
    if (moodFilter === null) {
      setMoodFilter([level]);
    } else if (moodFilter.includes(level)) {
      const next = moodFilter.filter((m) => m !== level);
      setMoodFilter(next.length === 0 ? null : next);
    } else {
      const next = [...moodFilter, level].sort();
      setMoodFilter(next.length === 5 ? null : next);
    }
  }

  async function handleSave(
    moodLevel: MoodLevel,
    lat: number | null,
    lng: number | null,
    placeName: string | null,
    note: string | null
  ) {
    await addMoodEntry(moodLevel, lat, lng, placeName, note);
  }

  return (
    <div className="relative w-full h-full">
      {/* Map */}
      <div className="absolute inset-0">
        {loading ? (
          <div className="w-full h-full bg-border animate-pulse" />
        ) : (
          <MoodMap entries={filteredEntries} />
        )}
      </div>

      {/* Top controls row */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-start justify-between gap-2">
        {/* Left: time + mood filters */}
        <div className="flex flex-col gap-2">
          {/* Time filter pills */}
          <div className="flex gap-1.5">
            {(["7d", "30d", "90d", "all"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setTimeFilter(filter)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-card transition-all focus:outline-none focus:ring-2 focus:ring-accent ${
                  timeFilter === filter
                    ? "bg-ink-primary text-white"
                    : "bg-surface text-ink-secondary hover:bg-bg"
                }`}
              >
                {filter === "all" ? "All" : filter === "7d" ? "7 days" : filter === "30d" ? "30 days" : "90 days"}
              </button>
            ))}
            {/* Mood filter toggle */}
            <button
              onClick={() => setMoodFilterOpen((v) => !v)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-semibold shadow-card transition-all focus:outline-none focus:ring-2 focus:ring-accent flex items-center gap-1 ${
                moodFilter !== null
                  ? "bg-accent text-white"
                  : "bg-surface text-ink-secondary hover:bg-bg"
              }`}
              aria-label="Filter by mood level"
            >
              <Filter size={12} aria-hidden="true" />
              Mood
            </button>
          </div>

          {/* Mood filter dropdown */}
          {moodFilterOpen && (
            <div className="bg-surface rounded-xl shadow-elevated p-2 flex gap-1.5">
              {([1, 2, 3, 4, 5] as MoodLevel[]).map((level) => {
                const config = MOOD_CONFIG[level];
                const active = moodFilter === null || moodFilter.includes(level);
                return (
                  <button
                    key={level}
                    onClick={() => toggleMoodLevel(level)}
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-offset-1 ${
                      active ? "ring-2 scale-110" : "opacity-35"
                    }`}
                    style={{
                      backgroundColor: config.color,
                      color: "white",
                      ["--tw-ring-color" as string]: config.color,
                    }}
                    aria-label={`${active ? "Hide" : "Show"} ${config.label} entries`}
                    aria-pressed={active}
                  >
                    {level}
                  </button>
                );
              })}
              {moodFilter !== null && (
                <button
                  onClick={() => setMoodFilter(null)}
                  className="px-2 py-1 text-xs text-ink-secondary hover:text-ink-primary transition-colors"
                >
                  Reset
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right: stats */}
        <div className="bg-surface rounded-xl shadow-card px-3 py-2 flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5">
            <Clock size={13} className="text-ink-tertiary" aria-hidden="true" />
            <span className="text-xs font-medium text-ink-secondary">
              {filteredEntries.length} logs
            </span>
          </div>
          <div className="w-px h-4 bg-border" />
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-ink-tertiary" aria-hidden="true" />
            <span className="text-xs font-medium text-ink-secondary">
              {entriesWithLocation.length} mapped
            </span>
          </div>
        </div>
      </div>

      {/* Empty state — no entries */}
      {!loading && entries.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-surface rounded-2xl shadow-elevated p-6 max-w-xs mx-4 text-center pointer-events-auto">
            <EmptyMapIllustration />
            <h3 className="font-heading font-bold text-lg text-ink-primary mt-4 mb-2">
              Your map is empty
            </h3>
            <p className="text-sm text-ink-secondary mb-4">
              Log your first mood to start mapping where you feel your best.
            </p>
            <button
              onClick={() => setLogSheetOpen(true)}
              className="bg-accent text-white px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Log Your First Mood
            </button>
          </div>
        </div>
      )}

      {/* Bottom stats if we have entries */}
      {!loading && filteredEntries.length > 0 && (
        <MoodSummaryBar entries={filteredEntries} />
      )}

      {/* FAB — Log Mood button */}
      <button
        onClick={() => setLogSheetOpen(true)}
        className="absolute bottom-6 right-6 z-20 w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent"
        style={{ boxShadow: "0 4px 20px rgba(75, 123, 245, 0.35)" }}
        aria-label="Log your mood"
      >
        <Plus size={24} strokeWidth={2.5} aria-hidden="true" />
      </button>

      {/* Log Sheet */}
      <LogMoodSheet
        isOpen={logSheetOpen}
        onClose={() => setLogSheetOpen(false)}
        onSave={handleSave}
      />
    </div>
  );
}

interface MoodSummaryBarProps {
  entries: MoodEntry[];
}

function MoodSummaryBar({ entries }: MoodSummaryBarProps) {
  const avgMood = entries.reduce((sum, e) => sum + e.moodLevel, 0) / entries.length;
  const avgLabel =
    avgMood >= 4.5
      ? "Excellent"
      : avgMood >= 3.5
      ? "Good"
      : avgMood >= 2.5
      ? "Neutral"
      : avgMood >= 1.5
      ? "Low"
      : "Very Low";

  return (
    <div className="absolute bottom-6 left-4 z-10 flex items-center gap-2">
      <div className="bg-surface rounded-xl shadow-card px-3 py-2 flex items-center gap-2">
        <BarChart3 size={14} className="text-accent" aria-hidden="true" />
        <span className="text-xs font-medium text-ink-secondary">
          Avg mood:{" "}
          <span className="text-ink-primary font-semibold">{avgLabel}</span>
        </span>
      </div>
    </div>
  );
}

function EmptyMapIllustration() {
  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mx-auto"
      aria-hidden="true"
    >
      <rect x="8" y="12" width="64" height="56" rx="8" fill="#F7F7F5" stroke="#E8E6E1" strokeWidth="1.5" />
      <line x1="8" y1="40" x2="72" y2="40" stroke="#E8E6E1" strokeWidth="2" strokeDasharray="6 4" />
      <line x1="35" y1="12" x2="35" y2="68" stroke="#E8E6E1" strokeWidth="2" strokeDasharray="6 4" />
      <path d="M22 32C22 28.686 24.686 26 28 26C31.314 26 34 28.686 34 32C34 36.5 28 44 28 44C28 44 22 36.5 22 32Z" fill="#E8B56A" opacity="0.5" />
      <circle cx="28" cy="32" r="3" fill="white" opacity="0.7" />
      <path d="M46 46C46 42.686 48.686 40 52 40C55.314 40 58 42.686 58 46C58 50.5 52 58 52 58C52 58 46 50.5 46 46Z" fill="#7DC5A8" opacity="0.5" />
      <circle cx="52" cy="46" r="3" fill="white" opacity="0.7" />
      <path d="M14 52C14 49.791 15.791 48 18 48C20.209 48 22 49.791 22 52C22 54.5 18 59 18 59C18 59 14 54.5 14 52Z" fill="#E8846A" opacity="0.5" />
      <circle cx="18" cy="52" r="2.5" fill="white" opacity="0.7" />
    </svg>
  );
}
