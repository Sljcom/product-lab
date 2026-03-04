import { useMemo } from "react";
import { Trash2, MapPin, Calendar, TrendingUp } from "lucide-react";
import { useLocalEntries } from "@/hooks/useLocalEntries";
import { MOOD_CONFIG, type MoodEntry, type MoodLevel } from "@/types";
import { formatRelativeTime } from "@/lib/moodUtils";
import { useToast } from "@/components/Toast";

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function getWeekStart(date: Date): string {
  const d = new Date(date);
  d.setDate(d.getDate() - d.getDay());
  d.setHours(0, 0, 0, 0);
  return d.toISOString().slice(0, 10);
}

interface WeeklySummary {
  weekStart: string;
  weekLabel: string;
  avgMood: number;
  topPlace: string | null;
  bestDay: string;
  entryCount: number;
}

function computeWeeklySummaries(entries: MoodEntry[]): WeeklySummary[] {
  const weeks = new Map<string, MoodEntry[]>();
  for (const entry of entries) {
    const key = getWeekStart(new Date(entry.createdAt));
    const arr = weeks.get(key);
    if (arr) arr.push(entry);
    else weeks.set(key, [entry]);
  }

  const summaries: WeeklySummary[] = [];
  for (const [weekStart, weekEntries] of weeks) {
    const avgMood = weekEntries.reduce((s, e) => s + e.moodLevel, 0) / weekEntries.length;

    // Top place by entry count
    const placeCounts = new Map<string, number>();
    for (const e of weekEntries) {
      const name = e.placeName ?? (e.lat !== null ? `${e.lat.toFixed(3)}, ${e.lng?.toFixed(3)}` : null);
      if (name) placeCounts.set(name, (placeCounts.get(name) ?? 0) + 1);
    }
    let topPlace: string | null = null;
    let topCount = 0;
    for (const [name, count] of placeCounts) {
      if (count > topCount) { topPlace = name; topCount = count; }
    }

    // Best day of week
    const dayMoods = new Map<number, number[]>();
    for (const e of weekEntries) {
      const day = new Date(e.createdAt).getDay();
      const arr = dayMoods.get(day);
      if (arr) arr.push(e.moodLevel);
      else dayMoods.set(day, [e.moodLevel]);
    }
    let bestDay = DAY_NAMES[0];
    let bestDayAvg = 0;
    for (const [day, moods] of dayMoods) {
      const avg = moods.reduce((s, m) => s + m, 0) / moods.length;
      if (avg > bestDayAvg) { bestDayAvg = avg; bestDay = DAY_NAMES[day]; }
    }

    const ws = new Date(weekStart + "T00:00:00");
    const weekLabel = `Week of ${ws.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

    summaries.push({ weekStart, weekLabel, avgMood, topPlace, bestDay, entryCount: weekEntries.length });
  }

  return summaries.sort((a, b) => b.weekStart.localeCompare(a.weekStart));
}

export function HistoryPage() {
  const { entries, loading, removeMoodEntry } = useLocalEntries();
  const { showToast } = useToast();
  const weeklySummaries = useMemo(() => computeWeeklySummaries(entries), [entries]);

  async function handleDelete(entry: MoodEntry) {
    await removeMoodEntry(entry.id);
    showToast("Entry deleted");
  }

  if (loading) {
    return (
      <div className="p-4 space-y-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-16 bg-border rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center px-6">
        <EmptyHistoryIllustration />
        <h3 className="font-heading font-semibold text-lg text-ink-primary mt-4 mb-2">
          No entries yet
        </h3>
        <p className="text-sm text-ink-secondary">
          Tap the + button on the map to log your first mood.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="px-4 py-4 border-b border-border">
        <h1 className="font-heading font-bold text-xl text-ink-primary">History</h1>
        <p className="text-sm text-ink-secondary mt-0.5">{entries.length} total entries</p>
      </div>

      {/* Weekly summaries — horizontal scroll */}
      {weeklySummaries.length > 0 && (
        <div className="px-4 pt-4 pb-2">
          <h2 className="font-heading font-semibold text-sm text-ink-tertiary uppercase tracking-wide mb-3">
            Weekly Summaries
          </h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
            {weeklySummaries.slice(0, 4).map((summary) => {
              const moodLevel = Math.min(5, Math.max(1, Math.round(summary.avgMood))) as MoodLevel;
              const config = MOOD_CONFIG[moodLevel];
              return (
                <div
                  key={summary.weekStart}
                  className="bg-surface rounded-xl border border-border p-3 shadow-card min-w-[200px] shrink-0"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar size={13} className="text-ink-tertiary" aria-hidden="true" />
                    <span className="text-xs font-semibold text-ink-primary">{summary.weekLabel}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: config.color }}
                    />
                    <span className="text-sm font-medium" style={{ color: config.color }}>
                      {config.label}
                    </span>
                    <span className="text-xs text-ink-tertiary ml-auto">
                      {summary.avgMood.toFixed(1)}/5
                    </span>
                  </div>
                  <div className="space-y-1 text-xs text-ink-secondary">
                    <div className="flex items-center gap-1.5">
                      <TrendingUp size={11} className="text-ink-tertiary shrink-0" aria-hidden="true" />
                      <span>Best day: <span className="font-medium text-ink-primary">{summary.bestDay}</span></span>
                    </div>
                    {summary.topPlace && (
                      <div className="flex items-center gap-1.5">
                        <MapPin size={11} className="text-ink-tertiary shrink-0" aria-hidden="true" />
                        <span className="truncate">Top spot: <span className="font-medium text-ink-primary">{summary.topPlace}</span></span>
                      </div>
                    )}
                    <p className="text-ink-tertiary">{summary.entryCount} entries</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Full entry list */}
      <div className="divide-y divide-border">
        {entries.map((entry) => {
          const config = MOOD_CONFIG[entry.moodLevel];
          return (
            <div key={entry.id} className="px-4 py-3 flex items-start gap-3 hover:bg-bg transition-colors group">
              <div
                className="w-3 h-3 rounded-full mt-1.5 shrink-0"
                style={{ backgroundColor: config.color }}
                aria-label={config.label}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold" style={{ color: config.color }}>
                    {config.label}
                  </span>
                  <span className="text-xs text-ink-tertiary shrink-0">
                    {formatRelativeTime(entry.createdAt)}
                  </span>
                </div>
                {entry.placeName && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-ink-tertiary shrink-0" aria-hidden="true" />
                    <span className="text-xs text-ink-secondary truncate">{entry.placeName}</span>
                  </div>
                )}
                {entry.lat !== null && !entry.placeName && (
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={11} className="text-ink-tertiary shrink-0" aria-hidden="true" />
                    <span className="text-xs text-ink-tertiary">
                      {entry.lat.toFixed(4)}, {entry.lng?.toFixed(4)}
                    </span>
                  </div>
                )}
                {entry.note && (
                  <p className="text-xs text-ink-secondary mt-1 italic">"{entry.note}"</p>
                )}
              </div>
              <button
                onClick={() => handleDelete(entry)}
                className="p-1.5 rounded-lg text-ink-tertiary hover:text-mood-verylow hover:bg-mood-verylow/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-mood-verylow"
                aria-label="Delete entry"
              >
                <Trash2 size={14} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function EmptyHistoryIllustration() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="12" y="8" width="48" height="56" rx="8" fill="#F7F7F5" stroke="#E8E6E1" strokeWidth="1.5" />
      <line x1="20" y1="24" x2="52" y2="24" stroke="#E8E6E1" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="34" x2="44" y2="34" stroke="#E8E6E1" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="44" x2="48" y2="44" stroke="#E8E6E1" strokeWidth="2" strokeLinecap="round" />
      <line x1="20" y1="54" x2="36" y2="54" stroke="#E8E6E1" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
