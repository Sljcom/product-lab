export type SoundCategory = "nature" | "urban" | "ambient" | "music" | "focus";

export interface Sound {
  id: string;
  name: string;
  description: string;
  category: SoundCategory;
  filePath: string;
}

export interface SoundState {
  active: boolean;
  volume: number;
}

export type BinauralPreset = "alpha" | "beta" | "theta" | "delta";

export interface BinauralConfig {
  active: boolean;
  preset: BinauralPreset;
  baseFrequency: number;
  beatFrequency: number;
  volume: number; // 0-1, user-adjustable binaural beat intensity
}

export const BINAURAL_PRESETS: Record<
  BinauralPreset,
  { label: string; hz: string; baseFrequency: number; beatFrequency: number; description: string }
> = {
  alpha: {
    label: "Alpha",
    hz: "8-12 Hz",
    baseFrequency: 200,
    beatFrequency: 10,
    description: "Creative focus",
  },
  beta: {
    label: "Beta",
    hz: "13-30 Hz",
    baseFrequency: 200,
    beatFrequency: 20,
    description: "Active concentration",
  },
  theta: {
    label: "Theta",
    hz: "4-7 Hz",
    baseFrequency: 200,
    beatFrequency: 6,
    description: "Deep relaxation",
  },
  delta: {
    label: "Delta",
    hz: "0.5-4 Hz",
    baseFrequency: 200,
    beatFrequency: 2,
    description: "Sleep",
  },
};

export type TimerMode = "work" | "break";

export interface TimerState {
  mode: TimerMode;
  running: boolean;
  remaining: number;
  workDuration: number;
  breakDuration: number;
  sessionsCompleted: number;
}

export interface SavedMix {
  id: string;
  name: string;
  sounds: Record<string, SoundState>;
  binaural: BinauralConfig;
  masterVolume: number;
  createdAt: string;
}

export type ThemeMode = "light" | "dark" | "system";

// Focus Stats types
export interface DailyStats {
  date: string; // YYYY-MM-DD
  focusMinutes: number;
  sessionsCompleted: number;
  soundUsage: Record<string, number>; // soundId -> minutes
}

export interface FocusStats {
  dailyStats: DailyStats[];
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string; // YYYY-MM-DD
  totalFocusMinutes: number;
  totalSessions: number;
  lifetimeSoundUsage: Record<string, number>; // soundId -> minutes
}
