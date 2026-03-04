import { useState, useMemo } from "react";
import type { PaletteWithCreator, FeedSort } from "@/types/palette";
import { generateDailyPalette } from "@/lib/daily";
import { nearestColorName } from "@/lib/color-names";

function makeColor(hex: string) {
  return { hex, name: nearestColorName(hex) };
}

function seededColors(seed: number): string[] {
  const colors: string[] = [];
  for (let i = 0; i < 5; i++) {
    let h = (seed * 137 + i * 73) % 360;
    if (h < 0) h += 360;
    const s = 40 + ((seed * 31 + i * 17) % 50);
    const l = 30 + ((seed * 43 + i * 23) % 40);
    const hslToHex = (h: number, s: number, l: number) => {
      const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
      const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l / 100 - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color)
          .toString(16)
          .padStart(2, "0");
      };
      return `#${f(0)}${f(8)}${f(4)}`;
    };
    colors.push(hslToHex(h, s, l));
  }
  return colors;
}

const DEMO_USERNAMES = [
  "designspark",
  "pixelcraft",
  "chromadev",
  "colorwhiz",
  "palettemaker",
  "huemaster",
  "tintlab",
  "shadeguru",
];

const PALETTE_NAMES = [
  "Ocean Breeze",
  "Sunset Boulevard",
  "Forest Canopy",
  "Midnight Jazz",
  "Coral Reef",
  "Mountain Dusk",
  "City Lights",
  "Autumn Harvest",
  "Spring Meadow",
  "Desert Storm",
  "Arctic Aurora",
  "Tropical Vibes",
  "Lavender Dreams",
  "Rustic Charm",
  "Neon Nights",
  "Pastel Morning",
  "Deep Ocean",
  "Golden Hour",
  "Emerald Isle",
  "Rose Garden",
  "Vintage Film",
  "Modern Minimal",
  "Electric Blue",
  "Warm Terracotta",
];

const DEMO_TAGS = ["warm", "cool", "vibrant", "pastel", "dark", "minimal", "retro", "earthy"];

function generateDemoPalettes(): PaletteWithCreator[] {
  const palettes: PaletteWithCreator[] = [];

  for (let i = 0; i < 24; i++) {
    const seed = (i + 1) * 7919;
    const username = DEMO_USERNAMES[i % DEMO_USERNAMES.length]!;
    const paletteName = PALETTE_NAMES[i % PALETTE_NAMES.length]!;
    const hexes = i < 7 ? generateDailyPalette(new Date(2026, 1, 18 - i)) : seededColors(seed);

    const tags: string[] = [];
    tags.push(DEMO_TAGS[(seed * 3) % DEMO_TAGS.length]!);
    if (i % 3 === 0) tags.push(DEMO_TAGS[(seed * 7) % DEMO_TAGS.length]!);

    palettes.push({
      id: `demo-${i}`,
      creator_id: `user-${i % 8}`,
      colors: hexes.map(makeColor),
      name: paletteName,
      tags,
      harmony: "analogous",
      is_public: true,
      likes_count: Math.floor(Math.abs(Math.sin(seed) * 200)),
      saves_count: Math.floor(Math.abs(Math.cos(seed) * 50)),
      created_at: new Date(2026, 1, 18 - Math.floor(i / 3)).toISOString(),
      creator: {
        username,
        display_name: username.charAt(0).toUpperCase() + username.slice(1),
        avatar_url: null,
      },
    });
  }

  return palettes;
}

const DEMO_PALETTES = generateDemoPalettes();

export function usePalettes(sort: FeedSort, tagFilter: string | null) {
  const [isLoading] = useState(false);

  const palettes = useMemo(() => {
    let result = [...DEMO_PALETTES];

    if (tagFilter) {
      result = result.filter((p) => p.tags.includes(tagFilter));
    }

    switch (sort) {
      case "popular":
        result.sort((a, b) => b.likes_count - a.likes_count);
        break;
      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
        break;
      case "trending":
        result.sort((a, b) => b.likes_count + b.saves_count - (a.likes_count + a.saves_count));
        break;
    }

    return result;
  }, [sort, tagFilter]);

  return { palettes, isLoading };
}

export function usePaletteById(id: string): PaletteWithCreator | undefined {
  return DEMO_PALETTES.find((p) => p.id === id);
}
