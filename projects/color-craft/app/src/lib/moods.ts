import type { HSL, MoodTag } from "@/types/palette";
import { hslToHex } from "./colors";

interface MoodConfig {
  hueRange: [number, number];
  satRange: [number, number];
  lightRange: [number, number];
}

const MOOD_CONFIGS: Record<MoodTag, MoodConfig> = {
  warm: { hueRange: [0, 60], satRange: [50, 90], lightRange: [40, 70] },
  cool: { hueRange: [180, 270], satRange: [40, 80], lightRange: [40, 70] },
  earthy: { hueRange: [20, 50], satRange: [20, 50], lightRange: [30, 60] },
  vibrant: { hueRange: [0, 360], satRange: [80, 100], lightRange: [45, 65] },
  pastel: { hueRange: [0, 360], satRange: [30, 60], lightRange: [75, 90] },
  dark: { hueRange: [0, 360], satRange: [20, 60], lightRange: [10, 35] },
  neon: { hueRange: [0, 360], satRange: [90, 100], lightRange: [50, 65] },
  minimal: { hueRange: [200, 230], satRange: [5, 20], lightRange: [40, 90] },
  retro: { hueRange: [10, 50], satRange: [40, 70], lightRange: [40, 65] },
};

const KEYWORD_TO_MOOD: Record<string, MoodTag> = {
  sunset: "warm",
  sunrise: "warm",
  fire: "warm",
  autumn: "warm",
  fall: "warm",
  cozy: "warm",
  ocean: "cool",
  sea: "cool",
  ice: "cool",
  winter: "cool",
  frost: "cool",
  arctic: "cool",
  forest: "earthy",
  nature: "earthy",
  wood: "earthy",
  rustic: "earthy",
  organic: "earthy",
  bold: "vibrant",
  bright: "vibrant",
  energetic: "vibrant",
  playful: "vibrant",
  fun: "vibrant",
  soft: "pastel",
  baby: "pastel",
  gentle: "pastel",
  light: "pastel",
  delicate: "pastel",
  night: "dark",
  noir: "dark",
  gothic: "dark",
  mysterious: "dark",
  moody: "dark",
  electric: "neon",
  cyber: "neon",
  futuristic: "neon",
  glow: "neon",
  rave: "neon",
  clean: "minimal",
  simple: "minimal",
  modern: "minimal",
  zen: "minimal",
  corporate: "minimal",
  vintage: "retro",
  nostalgic: "retro",
  "80s": "retro",
  "70s": "retro",
  classic: "retro",
};

function seededRandom(seed: string, index: number): number {
  let hash = 0;
  const str = seed + index.toString();
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return (Math.abs(hash) % 10000) / 10000;
}

function randomInRange(
  min: number,
  max: number,
  seed: string,
  idx: number
): number {
  return Math.round(min + seededRandom(seed, idx) * (max - min));
}

export function keywordToMood(keyword: string): MoodTag {
  const lower = keyword.toLowerCase().trim();
  if (KEYWORD_TO_MOOD[lower]) {
    return KEYWORD_TO_MOOD[lower];
  }

  for (const [kw, mood] of Object.entries(KEYWORD_TO_MOOD)) {
    if (lower.includes(kw) || kw.includes(lower)) {
      return mood;
    }
  }

  return "vibrant";
}

export function generateFromMood(
  keyword: string,
  count: number
): string[] {
  const mood = keywordToMood(keyword);
  const config = MOOD_CONFIGS[mood];
  const seed = keyword.toLowerCase().trim();
  const colors: string[] = [];

  for (let i = 0; i < count; i++) {
    let h = randomInRange(config.hueRange[0], config.hueRange[1], seed, i * 3);
    if (config.hueRange[0] > config.hueRange[1]) {
      h = (h + config.hueRange[0]) % 360;
    }

    const hsl: HSL = {
      h,
      s: randomInRange(config.satRange[0], config.satRange[1], seed, i * 3 + 1),
      l: randomInRange(config.lightRange[0], config.lightRange[1], seed, i * 3 + 2),
    };

    colors.push(hslToHex(hsl));
  }

  return colors;
}

export function getMoodTags(): MoodTag[] {
  return Object.keys(MOOD_CONFIGS) as MoodTag[];
}
