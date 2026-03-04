import { useMemo } from "react";
import clsx from "clsx";
import { CloudRain, Coffee, Flame, TreePine, BookOpen, Moon, Check, Shuffle, Headphones } from "lucide-react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { CATEGORY_CHIP } from "@/lib/categoryColors";
import type { SoundState, BinauralConfig, SoundCategory } from "@/types";

export interface ScenePreset {
  id: string;
  name: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  sounds: Record<string, number>;
  binaural?: { preset: "alpha" | "beta" | "theta" | "delta" };
}

export const SCENE_PRESETS: ScenePreset[] = [
  {
    id: "rainy-cafe",
    name: "Rainy Cafe",
    description: "Cozy coffee shop with rain outside",
    icon: CloudRain,
    sounds: { rain: 0.6, cafe: 0.4, "soft-piano": 0.2 },
  },
  {
    id: "deep-focus",
    name: "Deep Focus",
    description: "Brown noise + binaural beats for concentration",
    icon: BookOpen,
    sounds: { "brown-noise": 0.5, "lofi-beats": 0.25 },
    binaural: { preset: "beta" },
  },
  {
    id: "forest-morning",
    name: "Forest Morning",
    description: "Birds, creek, and gentle wind",
    icon: TreePine,
    sounds: { birds: 0.5, creek: 0.4, wind: 0.2, forest: 0.3 },
  },
  {
    id: "cozy-fireplace",
    name: "Cozy Fireplace",
    description: "Crackling fire with soft rain",
    icon: Flame,
    sounds: { fireplace: 0.7, rain: 0.3, "wind-chimes": 0.15 },
  },
  {
    id: "coffee-coding",
    name: "Coffee & Code",
    description: "Cafe ambience with keyboard clicks",
    icon: Coffee,
    sounds: { cafe: 0.5, keyboard: 0.3, "lofi-beats": 0.2 },
  },
  {
    id: "ocean-night",
    name: "Ocean Night",
    description: "Waves and ambient pads for sleep",
    icon: Moon,
    sounds: { ocean: 0.6, "ambient-pads": 0.3 },
    binaural: { preset: "delta" },
  },
];

function detectActiveScene(
  sounds: Record<string, SoundState>,
  binaural: BinauralConfig
): string | null {
  const activeSoundIds = Object.entries(sounds)
    .filter(([, s]) => s.active)
    .map(([id]) => id);

  if (activeSoundIds.length === 0) return null;

  for (const scene of SCENE_PRESETS) {
    const sceneSoundIds = Object.keys(scene.sounds);

    // Check same set of active sounds
    if (activeSoundIds.length !== sceneSoundIds.length) continue;
    if (!sceneSoundIds.every((id) => activeSoundIds.includes(id))) continue;

    // Check binaural state matches
    if (scene.binaural) {
      if (!binaural.active || binaural.preset !== scene.binaural.preset) continue;
    } else {
      if (binaural.active) continue;
    }

    return scene.id;
  }

  return null;
}

function getSoundName(id: string): string {
  return SOUND_CATALOG.find((s) => s.id === id)?.name ?? id;
}

function getSoundCategory(id: string): SoundCategory {
  return SOUND_CATALOG.find((s) => s.id === id)?.category ?? "nature";
}

function ScenePresets() {
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const randomizeMix = useMixerStore((s) => s.randomizeMix);
  const loadScenePreset = useMixerStore((s) => s.loadScenePreset);

  const activeSceneId = useMemo(
    () => detectActiveScene(sounds, binaural),
    [sounds, binaural]
  );

  const loadScene = (scene: ScenePreset) => {
    loadScenePreset(scene.sounds, scene.binaural);
  };

  return (
    <div className="rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <h3 className="mb-3 font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
        Quick Scenes
      </h3>
      <div className="grid grid-cols-2 gap-2">
        {SCENE_PRESETS.map((scene) => {
          const isActive = activeSceneId === scene.id;
          return (
            <button
              key={scene.id}
              onClick={() => loadScene(scene)}
              className={clsx(
                "relative flex flex-col items-center gap-1.5 rounded-lg border p-3 text-center transition-all",
                isActive
                  ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20 dark:border-[#2DD4A8]/40 dark:bg-[#2DD4A8]/5 dark:ring-[#2DD4A8]/20"
                  : "border-border hover:border-primary/30 hover:bg-surface-hover dark:border-[#2E2E36] dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#28282F]"
              )}
              aria-pressed={isActive}
            >
              {isActive && (
                <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-primary dark:bg-[#2DD4A8]">
                  <Check className="size-2.5 text-white dark:text-[#141418]" strokeWidth={3} />
                </span>
              )}
              <scene.icon className="size-5 text-primary dark:text-[#2DD4A8]" />
              <span
                className={clsx(
                  "font-heading text-xs font-semibold transition-colors",
                  isActive
                    ? "text-primary dark:text-[#2DD4A8]"
                    : "text-text-primary dark:text-[#EDEDEF]"
                )}
              >
                {scene.name}
              </span>
              <div className="flex flex-wrap items-center justify-center gap-1">
                {Object.entries(scene.sounds).map(([soundId, vol]) => {
                  const category = getSoundCategory(soundId);
                  return (
                    <span
                      key={soundId}
                      className={clsx(
                        "rounded-full px-1.5 py-px text-[8px] font-medium leading-tight",
                        CATEGORY_CHIP[category]
                      )}
                      title={`${getSoundName(soundId)} at ${Math.round(vol * 100)}%`}
                    >
                      {getSoundName(soundId)}
                    </span>
                  );
                })}
                {scene.binaural && (
                  <span
                    className="inline-flex items-center gap-0.5 rounded-full bg-accent/15 px-1.5 py-px text-[8px] font-medium leading-tight text-accent dark:bg-[#A89FD4]/10 dark:text-[#A89FD4]"
                    title={`Binaural ${scene.binaural.preset}`}
                  >
                    <Headphones className="size-2" />
                    {scene.binaural.preset}
                  </span>
                )}
              </div>
            </button>
          );
        })}
        <button
          onClick={randomizeMix}
          className="flex flex-col items-center gap-1.5 rounded-lg border border-dashed border-secondary/50 p-3 text-center transition-all hover:border-secondary hover:bg-secondary/5 active:scale-95 dark:border-[#F0C75E]/40 dark:hover:border-[#F0C75E]/70 dark:hover:bg-[#F0C75E]/5"
        >
          <Shuffle className="size-5 text-secondary dark:text-[#F0C75E]" />
          <span className="font-heading text-xs font-semibold text-text-primary dark:text-[#EDEDEF]">
            Surprise Me
          </span>
          <span className="text-[10px] leading-tight text-text-muted dark:text-[#9CA3AF]">
            Random mix of 2-5 sounds
          </span>
        </button>
      </div>
    </div>
  );
}

export default ScenePresets;
