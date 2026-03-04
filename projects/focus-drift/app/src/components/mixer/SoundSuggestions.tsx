import { useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { Sparkles, Plus } from "lucide-react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { SOUND_ICON_MAP } from "@/components/illustrations/SoundIcons";
import { CATEGORY_TEXT, CATEGORY_BORDER_LEFT } from "@/lib/categoryColors";

/**
 * Complementary sound pairings — maps a sound ID to an array of
 * sound IDs that pair well with it, sorted by affinity. Each entry
 * includes a suggested volume (0-1) and a short reason for the pairing.
 */
interface SoundPairing {
  id: string;
  volume: number;
  reason: string;
}

const COMPLEMENTARY_SOUNDS: Record<string, SoundPairing[]> = {
  // Nature
  rain: [
    { id: "thunder", volume: 0.25, reason: "adds depth to your rain" },
    { id: "cafe", volume: 0.3, reason: "cozy rainy-day cafe feel" },
    { id: "soft-piano", volume: 0.2, reason: "gentle melodies with rain" },
    { id: "fireplace", volume: 0.4, reason: "warm and sheltered vibe" },
  ],
  thunder: [
    { id: "rain", volume: 0.6, reason: "completes the storm" },
    { id: "wind", volume: 0.3, reason: "builds the atmosphere" },
    { id: "fireplace", volume: 0.5, reason: "cozy storm contrast" },
  ],
  wind: [
    { id: "wind-chimes", volume: 0.2, reason: "breezy and delicate" },
    { id: "birds", volume: 0.3, reason: "open-air meadow feel" },
    { id: "forest", volume: 0.4, reason: "rustling woodland" },
  ],
  ocean: [
    { id: "ambient-pads", volume: 0.25, reason: "ethereal seaside" },
    { id: "wind", volume: 0.2, reason: "coastal breeze" },
    { id: "birds", volume: 0.15, reason: "shore birds at dawn" },
  ],
  forest: [
    { id: "birds", volume: 0.4, reason: "brings the forest alive" },
    { id: "creek", volume: 0.35, reason: "forest stream setting" },
    { id: "wind", volume: 0.2, reason: "rustling canopy" },
  ],
  birds: [
    { id: "forest", volume: 0.35, reason: "woodland habitat" },
    { id: "creek", volume: 0.3, reason: "babbling brook setting" },
    { id: "wind", volume: 0.15, reason: "open meadow feel" },
  ],
  creek: [
    { id: "forest", volume: 0.35, reason: "creek in the woods" },
    { id: "birds", volume: 0.3, reason: "streamside birdsong" },
    { id: "wind", volume: 0.15, reason: "flowing through the valley" },
  ],

  // Urban
  cafe: [
    { id: "rain", volume: 0.4, reason: "rainy window seat" },
    { id: "lofi-beats", volume: 0.2, reason: "cafe playlist vibe" },
    { id: "keyboard", volume: 0.15, reason: "productive cafe session" },
    { id: "soft-piano", volume: 0.2, reason: "soft background music" },
  ],
  "city-traffic": [
    { id: "cafe", volume: 0.3, reason: "window table in the city" },
    { id: "rain", volume: 0.4, reason: "rainy city streets" },
  ],
  keyboard: [
    { id: "cafe", volume: 0.4, reason: "working from a cafe" },
    { id: "lofi-beats", volume: 0.2, reason: "coding soundtrack" },
    { id: "brown-noise", volume: 0.3, reason: "focus base layer" },
  ],
  library: [
    { id: "brown-noise", volume: 0.15, reason: "gentle masking" },
    { id: "rain", volume: 0.2, reason: "library on a rainy day" },
  ],

  // Ambient
  fireplace: [
    { id: "rain", volume: 0.4, reason: "storm outside, warm inside" },
    { id: "wind-chimes", volume: 0.1, reason: "gentle accent" },
    { id: "soft-piano", volume: 0.2, reason: "fireside melodies" },
  ],
  fan: [
    { id: "pink-noise", volume: 0.2, reason: "enhanced masking" },
    { id: "birds", volume: 0.15, reason: "open window feel" },
  ],
  "ac-hum": [
    { id: "brown-noise", volume: 0.2, reason: "deeper drone" },
    { id: "keyboard", volume: 0.15, reason: "office atmosphere" },
  ],
  "wind-chimes": [
    { id: "wind", volume: 0.3, reason: "breeze that moves them" },
    { id: "forest", volume: 0.3, reason: "garden setting" },
    { id: "birds", volume: 0.2, reason: "peaceful garden" },
  ],

  // Music
  "lofi-beats": [
    { id: "cafe", volume: 0.3, reason: "study cafe ambience" },
    { id: "rain", volume: 0.3, reason: "lo-fi and rain classic" },
    { id: "keyboard", volume: 0.1, reason: "productive coding vibe" },
  ],
  "soft-piano": [
    { id: "rain", volume: 0.4, reason: "classic rainy piano" },
    { id: "fireplace", volume: 0.3, reason: "warm evening recital" },
    { id: "ocean", volume: 0.25, reason: "piano by the sea" },
  ],
  "ambient-pads": [
    { id: "ocean", volume: 0.4, reason: "cosmic seaside" },
    { id: "rain", volume: 0.3, reason: "ethereal atmosphere" },
    { id: "wind", volume: 0.2, reason: "floating in the breeze" },
  ],

  // Focus
  "white-noise": [
    { id: "rain", volume: 0.2, reason: "soften the edges" },
    { id: "cafe", volume: 0.15, reason: "masked background chatter" },
  ],
  "pink-noise": [
    { id: "rain", volume: 0.25, reason: "natural complement" },
    { id: "fan", volume: 0.2, reason: "layered masking" },
  ],
  "brown-noise": [
    { id: "lofi-beats", volume: 0.2, reason: "deep focus combo" },
    { id: "rain", volume: 0.2, reason: "warm and grounded" },
    { id: "cafe", volume: 0.15, reason: "muffled background" },
  ],
};

/** Max number of suggestions to show */
const MAX_SUGGESTIONS = 3;

/** Only show suggestions when active sound count is in this range */
const MIN_ACTIVE_FOR_SUGGESTIONS = 1;
const MAX_ACTIVE_FOR_SUGGESTIONS = 4;

function SoundSuggestions() {
  const sounds = useMixerStore((s) => s.sounds);
  const toggleSound = useMixerStore((s) => s.toggleSound);
  const setSoundVolume = useMixerStore((s) => s.setSoundVolume);

  const activeSoundIds = useMemo(
    () => Object.entries(sounds).filter(([, s]) => s.active).map(([id]) => id),
    [sounds]
  );

  const suggestions = useMemo(() => {
    if (
      activeSoundIds.length < MIN_ACTIVE_FOR_SUGGESTIONS ||
      activeSoundIds.length > MAX_ACTIVE_FOR_SUGGESTIONS
    ) {
      return [];
    }

    // Collect candidate suggestions from all active sounds
    const candidates = new Map<string, { pairing: SoundPairing; sourceCount: number }>();

    for (const activeId of activeSoundIds) {
      const pairings = COMPLEMENTARY_SOUNDS[activeId];
      if (!pairings) continue;

      for (const pairing of pairings) {
        // Skip if already active
        if (activeSoundIds.includes(pairing.id)) continue;

        const existing = candidates.get(pairing.id);
        if (existing) {
          // Sound is suggested by multiple active sounds — boost priority
          existing.sourceCount += 1;
        } else {
          candidates.set(pairing.id, { pairing, sourceCount: 1 });
        }
      }
    }

    // Sort: sounds suggested by multiple active sounds first, then by order in pairings
    return Array.from(candidates.values())
      .sort((a, b) => b.sourceCount - a.sourceCount)
      .slice(0, MAX_SUGGESTIONS)
      .map((c) => c.pairing);
  }, [activeSoundIds]);

  const handleAddSound = useCallback(
    (suggestion: SoundPairing) => {
      // Activate the sound at the suggested volume
      setSoundVolume(suggestion.id, suggestion.volume);
      toggleSound(suggestion.id);
    },
    [toggleSound, setSoundVolume]
  );

  return (
    <AnimatePresence>
      {suggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="flex items-start gap-2 rounded-xl border border-dashed border-primary/20 bg-primary/[0.02] px-3 py-2.5 dark:border-[#2DD4A8]/15 dark:bg-[#2DD4A8]/[0.02]">
            <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary/50 dark:text-[#2DD4A8]/50" />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-text-muted dark:text-[#9CA3AF]">
                Sounds that pair well with your mix
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {suggestions.map((suggestion) => {
                  const sound = SOUND_CATALOG.find((s) => s.id === suggestion.id);
                  if (!sound) return null;
                  const IconComponent = SOUND_ICON_MAP[sound.id];

                  return (
                    <motion.button
                      key={suggestion.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      onClick={() => handleAddSound(suggestion)}
                      className={clsx(
                        "group flex items-center gap-1.5 rounded-lg border-l-2 px-2 py-1.5 text-left transition-all",
                        "bg-surface hover:bg-surface-hover hover:shadow-sm dark:bg-[#1E1E24] dark:hover:bg-[#28282F]",
                        "border border-border dark:border-[#2E2E36]",
                        CATEGORY_BORDER_LEFT[sound.category]
                      )}
                      title={`Add ${sound.name} — ${suggestion.reason}`}
                      aria-label={`Add ${sound.name} at ${Math.round(suggestion.volume * 100)}% volume. ${suggestion.reason}`}
                    >
                      {IconComponent && (
                        <span className={clsx("shrink-0", CATEGORY_TEXT[sound.category])}>
                          <IconComponent className="size-4" />
                        </span>
                      )}
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-semibold text-text-primary dark:text-[#EDEDEF]">
                          {sound.name}
                        </span>
                        <span className="block truncate text-[9px] leading-tight text-text-muted dark:text-[#9CA3AF]">
                          {suggestion.reason}
                        </span>
                      </span>
                      <Plus className="ml-0.5 size-3 shrink-0 text-text-muted/50 transition-colors group-hover:text-primary dark:text-[#9CA3AF]/50 dark:group-hover:text-[#2DD4A8]" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SoundSuggestions;
