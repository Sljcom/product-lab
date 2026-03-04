import type { SoundCategory } from "@/types";

/**
 * Shared category color maps — used across SoundTile, ActiveMixBar,
 * NowPlayingBar, ScenePresets, SoundGrid, StatsPage, and LandingPage.
 *
 * Centralised here to prevent duplication and ensure consistency.
 */

/** Category text color (icon/label foreground) */
export const CATEGORY_TEXT: Record<SoundCategory, string> = {
  nature: "text-cat-nature dark:text-[#5DDBA8]",
  urban: "text-cat-urban dark:text-[#F0C75E]",
  ambient: "text-cat-ambient dark:text-[#E09070]",
  music: "text-cat-music dark:text-[#A89FD4]",
  focus: "text-cat-focus dark:text-[#7DB4E0]",
};

/** Category solid background (badges, ranking circles) */
export const CATEGORY_BG_SOLID: Record<SoundCategory, string> = {
  nature: "bg-cat-nature dark:bg-[#5DDBA8]",
  urban: "bg-cat-urban dark:bg-[#F0C75E]",
  ambient: "bg-cat-ambient dark:bg-[#E09070]",
  music: "bg-cat-music dark:bg-[#A89FD4]",
  focus: "bg-cat-focus dark:bg-[#7DB4E0]",
};

/** Category light background (active tile fill, chip bg) */
export const CATEGORY_BG_LIGHT: Record<SoundCategory, string> = {
  nature: "bg-cat-nature/10",
  urban: "bg-cat-urban/10",
  ambient: "bg-cat-ambient/10",
  music: "bg-cat-music/10",
  focus: "bg-cat-focus/10",
};

/** Category light background variant (ActiveMixBar pills) — 15% opacity */
export const CATEGORY_BG_15: Record<SoundCategory, string> = {
  nature: "bg-cat-nature/15 dark:bg-[#5DDBA8]/15",
  urban: "bg-cat-urban/15 dark:bg-[#F0C75E]/15",
  ambient: "bg-cat-ambient/15 dark:bg-[#E09070]/15",
  music: "bg-cat-music/15 dark:bg-[#A89FD4]/15",
  focus: "bg-cat-focus/15 dark:bg-[#7DB4E0]/15",
};

/** Category left border (sound tiles) */
export const CATEGORY_BORDER_LEFT: Record<SoundCategory, string> = {
  nature: "border-l-cat-nature",
  urban: "border-l-cat-urban",
  ambient: "border-l-cat-ambient",
  music: "border-l-cat-music",
  focus: "border-l-cat-focus",
};

/** Category border (ActiveMixBar pills) — 30% opacity */
export const CATEGORY_BORDER_30: Record<SoundCategory, string> = {
  nature: "border-cat-nature/30 dark:border-[#5DDBA8]/30",
  urban: "border-cat-urban/30 dark:border-[#F0C75E]/30",
  ambient: "border-cat-ambient/30 dark:border-[#E09070]/30",
  music: "border-cat-music/30 dark:border-[#A89FD4]/30",
  focus: "border-cat-focus/30 dark:border-[#7DB4E0]/30",
};

/** Category dot color (small indicator dots in NowPlayingBar, LandingPage) */
export const CATEGORY_DOT: Record<SoundCategory, string> = {
  nature: "bg-cat-nature dark:bg-[#5DDBA8]",
  urban: "bg-cat-urban dark:bg-[#F0C75E]",
  ambient: "bg-cat-ambient dark:bg-[#E09070]",
  music: "bg-cat-music dark:bg-[#A89FD4]",
  focus: "bg-cat-focus dark:bg-[#7DB4E0]",
};

/** Category slider class (custom slider styling per category) */
export const CATEGORY_SLIDER: Record<SoundCategory, string> = {
  nature: "slider-nature",
  urban: "slider-urban",
  ambient: "slider-ambient",
  music: "slider-music",
  focus: "slider-focus",
};

/** Category equalizer bar fill color (SoundTile active state) */
export const CATEGORY_EQ_BAR: Record<SoundCategory, string> = {
  nature: "bg-cat-nature/60 dark:bg-[#5DDBA8]/60",
  urban: "bg-cat-urban/60 dark:bg-[#F0C75E]/60",
  ambient: "bg-cat-ambient/60 dark:bg-[#E09070]/60",
  music: "bg-cat-music/60 dark:bg-[#A89FD4]/60",
  focus: "bg-cat-focus/60 dark:bg-[#7DB4E0]/60",
};

/** Category chip colors (ScenePresets — bg + text at 15% opacity) */
export const CATEGORY_CHIP: Record<SoundCategory, string> = {
  nature: "bg-cat-nature/15 text-cat-nature dark:bg-[#5DDBA8]/10 dark:text-[#5DDBA8]",
  urban: "bg-cat-urban/15 text-cat-urban dark:bg-[#F0C75E]/10 dark:text-[#F0C75E]",
  ambient: "bg-cat-ambient/15 text-cat-ambient dark:bg-[#E09070]/10 dark:text-[#E09070]",
  music: "bg-cat-music/15 text-cat-music dark:bg-[#A89FD4]/10 dark:text-[#A89FD4]",
  focus: "bg-cat-focus/15 text-cat-focus dark:bg-[#7DB4E0]/10 dark:text-[#7DB4E0]",
};
