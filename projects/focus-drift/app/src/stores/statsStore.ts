import { create } from "zustand";
import type { DailyStats, FocusStats } from "@/types";

const STATS_KEY = "focusdrift-stats";

function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterdayStr(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function loadStats(): FocusStats {
  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (!stored) return defaultStats();
    return JSON.parse(stored) as FocusStats;
  } catch {
    return defaultStats();
  }
}

function defaultStats(): FocusStats {
  return {
    dailyStats: [],
    currentStreak: 0,
    longestStreak: 0,
    lastActiveDate: "",
    totalFocusMinutes: 0,
    totalSessions: 0,
    lifetimeSoundUsage: {},
  };
}

function persistStats(stats: FocusStats) {
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

function getOrCreateToday(dailyStats: DailyStats[]): { stats: DailyStats[]; todayIndex: number } {
  const today = todayStr();
  const idx = dailyStats.findIndex((d) => d.date === today);
  if (idx >= 0) {
    return { stats: dailyStats, todayIndex: idx };
  }
  const newDay: DailyStats = {
    date: today,
    focusMinutes: 0,
    sessionsCompleted: 0,
    soundUsage: {},
  };
  // Keep last 90 days
  const updated = [...dailyStats, newDay].slice(-90);
  return { stats: updated, todayIndex: updated.length - 1 };
}

function computeStreak(dailyStats: DailyStats[], lastActiveDate: string): { current: number; longest: number } {
  const today = todayStr();
  const yesterday = yesterdayStr();

  // If last active date is not today or yesterday, streak is broken
  if (lastActiveDate !== today && lastActiveDate !== yesterday) {
    // Check if today has activity
    const todayStats = dailyStats.find((d) => d.date === today);
    if (todayStats && todayStats.sessionsCompleted > 0) {
      return recomputeStreak(dailyStats);
    }
    return { current: 0, longest: computeLongestStreak(dailyStats) };
  }

  return recomputeStreak(dailyStats);
}

function recomputeStreak(dailyStats: DailyStats[]): { current: number; longest: number } {
  // Sort descending
  const sorted = [...dailyStats]
    .filter((d) => d.sessionsCompleted > 0)
    .sort((a, b) => b.date.localeCompare(a.date));

  if (sorted.length === 0) return { current: 0, longest: 0 };

  const today = todayStr();
  const yesterday = yesterdayStr();

  // Current streak: count consecutive days from today/yesterday backwards
  let current = 0;
  const firstDate = sorted[0]?.date;
  if (firstDate !== today && firstDate !== yesterday) {
    current = 0;
  } else {
    let expectedDate = firstDate === today ? today : yesterday;
    for (const day of sorted) {
      if (day.date === expectedDate) {
        current++;
        const d = new Date(expectedDate);
        d.setDate(d.getDate() - 1);
        expectedDate = d.toISOString().slice(0, 10);
      } else if (day.date < expectedDate) {
        break;
      }
    }
  }

  const longest = computeLongestStreak(dailyStats);
  return { current, longest: Math.max(current, longest) };
}

function computeLongestStreak(dailyStats: DailyStats[]): number {
  const activeDays = dailyStats
    .filter((d) => d.sessionsCompleted > 0)
    .map((d) => d.date)
    .sort();

  if (activeDays.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < activeDays.length; i++) {
    const prev = new Date(activeDays[i - 1]!);
    const curr = new Date(activeDays[i]!);
    const diffMs = curr.getTime() - prev.getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      current++;
      longest = Math.max(longest, current);
    } else if (diffDays > 1) {
      current = 1;
    }
  }

  return longest;
}

interface StatsStore extends FocusStats {
  recordSession: (durationMinutes: number, activeSoundIds: string[]) => void;
  recordSoundUsage: (activeSoundIds: string[], minutes: number) => void;
}

export const useStatsStore = create<StatsStore>((set) => {
  const initial = loadStats();

  return {
    ...initial,

    recordSession: (durationMinutes, activeSoundIds) => {
      set((state) => {
        const { stats: dailyStats, todayIndex } = getOrCreateToday([...state.dailyStats]);
        const today = dailyStats[todayIndex];
        if (!today) return state;

        today.sessionsCompleted += 1;
        today.focusMinutes += durationMinutes;

        // Track sound usage for this session
        for (const soundId of activeSoundIds) {
          today.soundUsage[soundId] = (today.soundUsage[soundId] ?? 0) + durationMinutes;
        }

        const newLifetimeUsage = { ...state.lifetimeSoundUsage };
        for (const soundId of activeSoundIds) {
          newLifetimeUsage[soundId] = (newLifetimeUsage[soundId] ?? 0) + durationMinutes;
        }

        const lastActiveDate = todayStr();
        const { current, longest } = computeStreak(dailyStats, lastActiveDate);

        const updated: FocusStats = {
          dailyStats,
          currentStreak: current,
          longestStreak: longest,
          lastActiveDate,
          totalFocusMinutes: state.totalFocusMinutes + durationMinutes,
          totalSessions: state.totalSessions + 1,
          lifetimeSoundUsage: newLifetimeUsage,
        };

        persistStats(updated);
        return updated;
      });
    },

    recordSoundUsage: (activeSoundIds, minutes) => {
      if (activeSoundIds.length === 0 || minutes <= 0) return;

      set((state) => {
        const { stats: dailyStats, todayIndex } = getOrCreateToday([...state.dailyStats]);
        const today = dailyStats[todayIndex];
        if (!today) return state;

        today.focusMinutes += minutes;
        for (const soundId of activeSoundIds) {
          today.soundUsage[soundId] = (today.soundUsage[soundId] ?? 0) + minutes;
        }

        const newLifetimeUsage = { ...state.lifetimeSoundUsage };
        for (const soundId of activeSoundIds) {
          newLifetimeUsage[soundId] = (newLifetimeUsage[soundId] ?? 0) + minutes;
        }

        const lastActiveDate = todayStr();

        const updated: FocusStats = {
          dailyStats,
          currentStreak: state.currentStreak,
          longestStreak: state.longestStreak,
          lastActiveDate,
          totalFocusMinutes: state.totalFocusMinutes + minutes,
          totalSessions: state.totalSessions,
          lifetimeSoundUsage: newLifetimeUsage,
        };

        persistStats(updated);
        return updated;
      });
    },
  };
});
