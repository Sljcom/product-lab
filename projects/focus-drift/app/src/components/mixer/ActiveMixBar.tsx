import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Headphones, Lock, Disc3 } from "lucide-react";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { SOUND_ICON_MAP } from "@/components/illustrations/SoundIcons";
import { CATEGORY_BG_15, CATEGORY_BORDER_30, CATEGORY_TEXT, CATEGORY_BG_SOLID } from "@/lib/categoryColors";

function ActiveMixBar() {
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const toggleSound = useMixerStore((s) => s.toggleSound);
  const lockedSounds = useMixerStore((s) => s.lockedSounds);
  const soloState = useMixerStore((s) => s.soloState);
  const soloSound = useMixerStore((s) => s.soloSound);

  const activeSounds = useMemo(() => {
    return SOUND_CATALOG.filter((sound) => {
      const state = sounds[sound.id];
      return state?.active;
    }).map((sound) => ({
      ...sound,
      volume: sounds[sound.id]?.volume ?? 0.5,
      locked: lockedSounds.includes(sound.id),
    }));
  }, [sounds, lockedSounds]);

  const hasAnything = activeSounds.length > 0 || binaural.active;

  if (!hasAnything) return null;

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden rounded-xl border border-border/60 bg-surface/50 px-3 py-2.5 backdrop-blur-sm dark:border-[#2E2E36]/60 dark:bg-[#1E1E24]/50"
    >
      <div className="flex items-center gap-2">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
          {soloState ? "Solo" : "Mix"}
        </span>
        {soloState && (
          <button
            onClick={() => soloSound(soloState.soundId)}
            className="flex items-center gap-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary transition-colors hover:bg-primary/15 dark:border-[#2DD4A8]/30 dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8] dark:hover:bg-[#2DD4A8]/15"
            aria-label="Exit solo mode and restore previous mix"
            title="Exit solo mode"
          >
            <Disc3 className="size-3" />
            Exit Solo
          </button>
        )}
        <div className="flex flex-1 flex-wrap items-center gap-1.5">
          <AnimatePresence mode="popLayout">
            {activeSounds.map((sound) => {
              const IconComponent = SOUND_ICON_MAP[sound.id];
              return (
                <motion.button
                  key={sound.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => toggleSound(sound.id)}
                  className={clsx(
                    "group relative flex items-center gap-1.5 rounded-lg border py-1 pl-2 pr-1.5 transition-colors hover:shadow-sm",
                    CATEGORY_BG_15[sound.category],
                    CATEGORY_BORDER_30[sound.category]
                  )}
                  aria-label={`${sound.name} at ${Math.round(sound.volume * 100)}%${sound.locked ? " (locked)" : ""}. Click to stop.`}
                >
                  {/* Volume indicator bar */}
                  <div className="absolute bottom-0 left-0 h-0.5 rounded-b-lg transition-all" style={{ width: `${sound.volume * 100}%` }}>
                    <div className={clsx("h-full rounded-b-lg", CATEGORY_BG_SOLID[sound.category])} />
                  </div>

                  {IconComponent && (
                    <span className={clsx("shrink-0", CATEGORY_TEXT[sound.category])}>
                      <IconComponent className="size-3.5" />
                    </span>
                  )}
                  <span className={clsx(
                    "text-[11px] font-semibold leading-none",
                    CATEGORY_TEXT[sound.category]
                  )}>
                    {sound.name}
                  </span>
                  {sound.locked && (
                    <Lock className="size-2.5 text-secondary/60 dark:text-[#F0C75E]/60" />
                  )}
                  <X className="size-3 text-text-muted/0 transition-colors group-hover:text-text-muted dark:group-hover:text-[#9CA3AF]" />
                </motion.button>
              );
            })}
            {binaural.active && (
              <motion.div
                key="binaural"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/15 py-1 pl-2 pr-2.5 dark:border-[#A89FD4]/30 dark:bg-[#A89FD4]/15"
              >
                <Headphones className="size-3.5 text-accent dark:text-[#A89FD4]" />
                <span className="text-[11px] font-semibold leading-none text-accent dark:text-[#A89FD4]">
                  {binaural.preset.charAt(0).toUpperCase() + binaural.preset.slice(1)}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        <span className="shrink-0 text-[10px] font-medium tabular-nums text-text-muted dark:text-[#9CA3AF]">
          {activeSounds.length}{binaural.active ? "+1" : ""}
        </span>
      </div>
    </motion.div>
  );
}

export default ActiveMixBar;
