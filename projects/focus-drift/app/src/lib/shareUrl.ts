import type { SoundState, BinauralConfig, BinauralPreset } from "@/types";

/**
 * Encodes active mix state into URL search params.
 * Format: ?s=rain:60,cafe:20,lofi-beats:30&mv=70&b=alpha
 *   s  = active sounds as id:volume(0-100) pairs
 *   mv = master volume (0-100)
 *   b  = binaural preset (alpha|beta|theta|delta), omitted if inactive
 */
export function encodeMixToUrl(
  sounds: Record<string, SoundState>,
  masterVolume: number,
  binaural: BinauralConfig
): string {
  const activeSounds = Object.entries(sounds)
    .filter(([, state]) => state.active)
    .map(([id, state]) => `${id}:${Math.round(state.volume * 100)}`)
    .join(",");

  if (!activeSounds && !binaural.active) {
    return "";
  }

  const params = new URLSearchParams();

  if (activeSounds) {
    params.set("s", activeSounds);
  }

  params.set("mv", String(Math.round(masterVolume * 100)));

  if (binaural.active) {
    params.set("b", binaural.preset);
  }

  return `?${params.toString()}`;
}

const VALID_PRESETS = new Set<string>(["alpha", "beta", "theta", "delta"]);

interface DecodedMix {
  sounds: Record<string, { active: boolean; volume: number }>;
  masterVolume: number;
  binaural: { active: boolean; preset: BinauralPreset } | null;
}

/**
 * Decodes URL search params into partial mix state.
 * Returns null if no valid share params found.
 */
export function decodeMixFromUrl(search: string): DecodedMix | null {
  const params = new URLSearchParams(search);
  const soundsParam = params.get("s");
  const mvParam = params.get("mv");
  const binauralParam = params.get("b");

  if (!soundsParam && !binauralParam) {
    return null;
  }

  const sounds: Record<string, { active: boolean; volume: number }> = {};

  if (soundsParam) {
    for (const entry of soundsParam.split(",")) {
      const colonIdx = entry.lastIndexOf(":");
      if (colonIdx === -1) continue;
      const id = entry.slice(0, colonIdx);
      const vol = parseInt(entry.slice(colonIdx + 1), 10);
      if (id && !isNaN(vol) && vol >= 0 && vol <= 100) {
        sounds[id] = { active: true, volume: vol / 100 };
      }
    }
  }

  const masterVolume = mvParam ? Math.min(100, Math.max(0, parseInt(mvParam, 10))) / 100 : 0.7;

  let binaural: { active: boolean; preset: BinauralPreset } | null = null;
  if (binauralParam && VALID_PRESETS.has(binauralParam)) {
    binaural = { active: true, preset: binauralParam as BinauralPreset };
  }

  return { sounds, masterVolume, binaural };
}

/**
 * Builds a full shareable URL for the current mix.
 */
export function buildShareUrl(
  sounds: Record<string, SoundState>,
  masterVolume: number,
  binaural: BinauralConfig
): string {
  const query = encodeMixToUrl(sounds, masterVolume, binaural);
  return `${window.location.origin}/mix${query}`;
}
