import { useMemo, useSyncExternalStore } from "react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import type { SoundCategory } from "@/types";

/** RGB tint values per category — applied at very low opacity for subtle ambient effect */
const CATEGORY_TINTS: Record<SoundCategory, { light: string; dark: string }> = {
  nature: { light: "76, 175, 138", dark: "93, 219, 168" },
  urban: { light: "212, 168, 71", dark: "240, 199, 94" },
  ambient: { light: "194, 122, 91", dark: "224, 144, 112" },
  music: { light: "124, 109, 184", dark: "168, 159, 212" },
  focus: { light: "90, 142, 194", dark: "125, 180, 224" },
};

interface CategoryWeight {
  category: SoundCategory;
  weight: number;
}

function getIsDark(): boolean {
  return document.documentElement.classList.contains("dark");
}

function subscribeToDarkMode(callback: () => void): () => void {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

/**
 * Returns a subtle CSS gradient string based on which sound categories
 * are actively playing and their combined volumes. The gradient overlays
 * the page background for an immersive "ambient color" effect.
 *
 * Returns null if no sounds are active.
 */
export function useAmbientColor(): string | null {
  const isDark = useSyncExternalStore(subscribeToDarkMode, getIsDark);
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);

  return useMemo(() => {
    const categoryWeights: Partial<Record<SoundCategory, number>> = {};
    let totalWeight = 0;

    for (const sound of SOUND_CATALOG) {
      const state = sounds[sound.id];
      if (state?.active) {
        categoryWeights[sound.category] = (categoryWeights[sound.category] ?? 0) + state.volume;
        totalWeight += state.volume;
      }
    }

    if (binaural.active) {
      categoryWeights.focus = (categoryWeights.focus ?? 0) + 0.3;
      totalWeight += 0.3;
    }

    if (totalWeight === 0) return null;

    const sorted: CategoryWeight[] = (Object.entries(categoryWeights) as [SoundCategory, number][])
      .map(([category, weight]) => ({ category, weight }))
      .sort((a, b) => b.weight - a.weight)
      .slice(0, 2);

    const maxOpacity = isDark ? 0.08 : 0.06;
    const mode = isDark ? "dark" : "light";

    if (sorted.length === 1) {
      const entry = sorted[0] as CategoryWeight;
      const opacity = Math.min(maxOpacity, (entry.weight / totalWeight) * maxOpacity);
      const rgb = CATEGORY_TINTS[entry.category][mode];
      return `radial-gradient(ellipse at 50% 30%, rgba(${rgb}, ${opacity.toFixed(3)}) 0%, transparent 70%)`;
    }

    const c1 = sorted[0] as CategoryWeight;
    const c2 = sorted[1] as CategoryWeight;
    const total = c1.weight + c2.weight;
    const o1 = Math.min(maxOpacity, (c1.weight / total) * maxOpacity);
    const o2 = Math.min(maxOpacity, (c2.weight / total) * maxOpacity);
    const rgb1 = CATEGORY_TINTS[c1.category][mode];
    const rgb2 = CATEGORY_TINTS[c2.category][mode];

    return [
      `radial-gradient(ellipse at 30% 20%, rgba(${rgb1}, ${o1.toFixed(3)}) 0%, transparent 60%)`,
      `radial-gradient(ellipse at 70% 80%, rgba(${rgb2}, ${o2.toFixed(3)}) 0%, transparent 60%)`,
    ].join(", ");
  }, [sounds, binaural, isDark]);
}
