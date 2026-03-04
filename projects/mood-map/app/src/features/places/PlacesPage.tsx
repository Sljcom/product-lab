import { useMemo } from "react";
import { TrendingUp, TrendingDown, MapPin } from "lucide-react";
import { useLocalEntries } from "@/hooks/useLocalEntries";
import { groupEntriesByPlace } from "@/lib/moodUtils";
import { MOOD_CONFIG } from "@/types";
import type { Place } from "@/types";

export function PlacesPage() {
  const { entries, loading } = useLocalEntries();

  const places = useMemo(() => groupEntriesByPlace(entries), [entries]);
  const bestPlace = places.length > 0
    ? [...places].sort((a, b) => b.avgMoodLevel - a.avgMoodLevel)[0]
    : null;
  const worstPlace = places.length > 1
    ? [...places].sort((a, b) => a.avgMoodLevel - b.avgMoodLevel)[0]
    : null;

  if (loading) {
    return (
      <div className="p-4 space-y-3">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-20 bg-border rounded-xl animate-pulse" />
        ))}
      </div>
    );
  }

  if (places.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center px-6">
        <EmptyPlacesIllustration />
        <h3 className="font-heading font-semibold text-lg text-ink-primary mt-4 mb-2">
          No places yet
        </h3>
        <p className="text-sm text-ink-secondary">
          Log moods with location to discover where you feel your best.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-auto">
      <div className="px-4 py-4 border-b border-border">
        <h1 className="font-heading font-bold text-xl text-ink-primary">My Places</h1>
        <p className="text-sm text-ink-secondary mt-0.5">{places.length} unique locations</p>
      </div>

      <div className="p-4 flex flex-col gap-4">
        {/* Best / Worst highlight cards */}
        {(bestPlace || worstPlace) && (
          <div className="grid grid-cols-2 gap-3">
            {bestPlace && (
              <HighlightCard
                label="Best Place"
                place={bestPlace}
                icon={<TrendingUp size={14} className="text-mood-excellent" aria-hidden="true" />}
                accentColor="#4AABA2"
              />
            )}
            {worstPlace && bestPlace !== worstPlace && (
              <HighlightCard
                label="Stress Zone"
                place={worstPlace}
                icon={<TrendingDown size={14} className="text-mood-verylow" aria-hidden="true" />}
                accentColor="#E8846A"
              />
            )}
          </div>
        )}

        {/* Full places list */}
        <h2 className="font-heading font-semibold text-base text-ink-primary">All Locations</h2>
        <div className="flex flex-col gap-2">
          {places.map((place) => (
            <PlaceRow key={`${place.lat}-${place.lng}`} place={place} />
          ))}
        </div>
      </div>
    </div>
  );
}

interface HighlightCardProps {
  label: string;
  place: Place;
  icon: React.ReactNode;
  accentColor: string;
}

function HighlightCard({ label, place, icon, accentColor }: HighlightCardProps) {
  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-card">
      <div className="flex items-center gap-1.5 mb-2">
        {icon}
        <span className="text-xs font-semibold text-ink-tertiary uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-semibold text-ink-primary truncate">{place.name}</p>
      <p className="text-xs text-ink-secondary mt-0.5">
        Avg mood:{" "}
        <span className="font-semibold" style={{ color: accentColor }}>
          {place.avgMoodLevel.toFixed(1)}/5
        </span>
      </p>
      <p className="text-xs text-ink-tertiary">{place.entryCount} logs</p>
    </div>
  );
}

function PlaceRow({ place }: { place: Place }) {
  const moodLevel = Math.round(place.avgMoodLevel) as 1 | 2 | 3 | 4 | 5;
  const config = MOOD_CONFIG[moodLevel] ?? MOOD_CONFIG[3];
  const pct = ((place.avgMoodLevel - 1) / 4) * 100;

  return (
    <div className="bg-surface rounded-xl border border-border p-3 shadow-card">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2 min-w-0">
          <MapPin size={14} className="text-ink-tertiary mt-0.5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium text-ink-primary truncate">{place.name}</p>
        </div>
        <span
          className="text-xs font-semibold shrink-0"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
      </div>
      {/* Mood bar */}
      <div className="mt-2 h-1.5 bg-bg rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${pct}%`, backgroundColor: config.color }}
        />
      </div>
      <p className="text-xs text-ink-tertiary mt-1">{place.entryCount} entries · avg {place.avgMoodLevel.toFixed(1)}/5</p>
    </div>
  );
}

function EmptyPlacesIllustration() {
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="36" cy="36" r="28" fill="#F7F7F5" stroke="#E8E6E1" strokeWidth="1.5" />
      <path d="M36 16C28.268 16 22 22.268 22 30C22 42 36 56 36 56C36 56 50 42 50 30C50 22.268 43.732 16 36 16Z" fill="#C4C4B2" opacity="0.5" />
      <circle cx="36" cy="30" r="5" fill="white" opacity="0.8" />
    </svg>
  );
}
