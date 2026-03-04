export interface Kit {
  id: string;
  name: string;
  category: string;
  tracks: TrackDefinition[];
  isPremium: boolean;
}

export interface SynthConfig {
  type: "membrane" | "metal" | "noise" | "mono" | "am" | "fm";
  options: Record<string, unknown>;
  note: string;
  duration: string;
}

export interface TrackDefinition {
  name: string;
  synth: SynthConfig;
  color: TrackColor;
}

export type TrackColor = "violet" | "pink" | "cyan" | "lime";

export const TRACK_COLORS: TrackColor[] = ["violet", "pink", "cyan", "lime"];

export const TRACK_COLOR_MAP: Record<
  TrackColor,
  { bg: string; glow: string; text: string; hover: string }
> = {
  violet: {
    bg: "bg-violet",
    glow: "shadow-glow-violet",
    text: "text-violet",
    hover: "bg-violet/30",
  },
  pink: {
    bg: "bg-pink",
    glow: "shadow-glow-pink",
    text: "text-pink",
    hover: "bg-pink/30",
  },
  cyan: {
    bg: "bg-cyan",
    glow: "shadow-glow-cyan",
    text: "text-cyan",
    hover: "bg-cyan/30",
  },
  lime: {
    bg: "bg-lime",
    glow: "shadow-glow-lime",
    text: "text-lime",
    hover: "bg-lime/30",
  },
};

/** A single step pattern row: array of 16 booleans */
export type PatternRow = boolean[];

/** Full beat pattern: 4 rows of 16 steps each */
export type Pattern = PatternRow[];

export interface BeatMetadata {
  id: string;
  name: string;
  bpm: number;
  kitId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Beat extends BeatMetadata {
  pattern: Pattern;
  userId: string | null;
  isPublished: boolean;
  playCount: number;
  voteCount: number;
}

export interface LocalBeat extends BeatMetadata {
  pattern: Pattern;
}

export type PlaybackState = "stopped" | "playing" | "paused";
