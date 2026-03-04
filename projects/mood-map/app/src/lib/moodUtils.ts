import type { MoodEntry, MoodLevel, Place } from "@/types";

export function formatMoodLevel(level: MoodLevel): string {
  const labels: Record<MoodLevel, string> = {
    1: "Very Low",
    2: "Low",
    3: "Neutral",
    4: "Good",
    5: "Excellent",
  };
  return labels[level];
}

export function moodLevelToColor(level: MoodLevel): string {
  const colors: Record<MoodLevel, string> = {
    1: "#E8846A",
    2: "#E8B56A",
    3: "#C4C4B2",
    4: "#7DC5A8",
    5: "#4AABA2",
  };
  return colors[level];
}

/** Groups entries by proximity (~100m radius) and computes per-place stats */
export function groupEntriesByPlace(entries: MoodEntry[]): Place[] {
  const RADIUS_DEGREES = 0.001; // ~100m
  const clusters: Place[] = [];

  for (const entry of entries) {
    if (entry.lat === null || entry.lng === null) continue;

    let matched = false;
    for (const cluster of clusters) {
      const dLat = Math.abs(cluster.lat - entry.lat);
      const dLng = Math.abs(cluster.lng - entry.lng);
      if (dLat < RADIUS_DEGREES && dLng < RADIUS_DEGREES) {
        cluster.entries.push(entry);
        cluster.entryCount += 1;
        // recalculate average
        const sum = cluster.entries.reduce(
          (acc, e) => acc + e.moodLevel,
          0
        );
        cluster.avgMoodLevel = sum / cluster.entries.length;
        matched = true;
        break;
      }
    }

    if (!matched) {
      clusters.push({
        name:
          entry.placeName ??
          `${entry.lat.toFixed(4)}, ${entry.lng.toFixed(4)}`,
        lat: entry.lat,
        lng: entry.lng,
        entryCount: 1,
        avgMoodLevel: entry.moodLevel,
        entries: [entry],
      });
    }
  }

  return clusters.sort((a, b) => b.entryCount - a.entryCount);
}

export function formatRelativeTime(isoString: string): string {
  const now = new Date();
  const date = new Date(isoString);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return "yesterday";
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function generateId(): string {
  return crypto.randomUUID();
}
