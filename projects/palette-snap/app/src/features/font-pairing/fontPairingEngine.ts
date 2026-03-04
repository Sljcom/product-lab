import { FONT_PAIRINGS, DEFAULT_PAIRINGS } from "./fontPairings";
import type { FontPairing } from "./types";
import type { AestheticTag } from "@/types/supabase";

export function getTopPairings(
  aestheticTag: AestheticTag | null,
  colorTemperature: "warm" | "cool" | "neutral" = "neutral",
  count = 3
): FontPairing[] {
  if (!aestheticTag) {
    // Return defaults if no aesthetic tag
    return DEFAULT_PAIRINGS.map(
      (id) => FONT_PAIRINGS.find((p) => p.id === id)!
    ).filter(Boolean);
  }

  // Score pairings by aesthetic match
  const scored = FONT_PAIRINGS.map((pairing) => {
    let score = 0;

    // Primary aesthetic match
    if (pairing.aesthetics[0] === aestheticTag) score += 3;
    else if (pairing.aesthetics.includes(aestheticTag)) score += 1;

    // Color temperature bonus: warm aesthetics get serif boost
    const isWarmAesthetic =
      aestheticTag === "warm-artisan" || aestheticTag === "natural-organic";
    if (colorTemperature === "warm" && isWarmAesthetic) score += 1;

    return { pairing, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.pairing);
}

export function getPairingById(id: string): FontPairing | undefined {
  return FONT_PAIRINGS.find((p) => p.id === id);
}
