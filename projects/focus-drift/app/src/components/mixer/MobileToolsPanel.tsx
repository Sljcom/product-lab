import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  X,
  Play,
  Pause,
  CloudRain,
  Coffee,
  Flame,
  TreePine,
  BookOpen,
  Moon,
  Shuffle,
  Timer,
  Bed,
  Wind,
  Check,
} from "lucide-react";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";
import { usePomodoroStore } from "@/stores/pomodoroStore";
import { SCENE_PRESETS } from "./ScenePresets";
import type { SoundState, BinauralConfig } from "@/types";

function detectActiveSceneId(
  sounds: Record<string, SoundState>,
  binaural: BinauralConfig
): string | null {
  const activeSoundIds = Object.entries(sounds)
    .filter(([, s]) => s.active)
    .map(([id]) => id);

  if (activeSoundIds.length === 0) return null;

  for (const scene of SCENE_PRESETS) {
    const sceneSoundIds = Object.keys(scene.sounds);
    if (activeSoundIds.length !== sceneSoundIds.length) continue;
    if (!sceneSoundIds.every((id) => activeSoundIds.includes(id))) continue;

    if (scene.binaural) {
      if (!binaural.active || binaural.preset !== scene.binaural.preset) continue;
    } else {
      if (binaural.active) continue;
    }
    return scene.id;
  }
  return null;
}

const SCENE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  "rainy-cafe": CloudRain,
  "deep-focus": BookOpen,
  "forest-morning": TreePine,
  "cozy-fireplace": Flame,
  "coffee-coding": Coffee,
  "ocean-night": Moon,
};

function formatTimerCompact(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function MobileToolsPanel() {
  const [open, setOpen] = useState(false);
  const sounds = useMixerStore((s) => s.sounds);
  const binaural = useMixerStore((s) => s.binaural);
  const loadScenePreset = useMixerStore((s) => s.loadScenePreset);
  const randomizeMix = useMixerStore((s) => s.randomizeMix);
  const togglePlayPause = useMixerStore((s) => s.togglePlayPause);
  const pausedSnapshot = useMixerStore((s) => s.pausedSnapshot);

  const timerRunning = usePomodoroStore((s) => s.running);
  const timerRemaining = usePomodoroStore((s) => s.remaining);
  const timerMode = usePomodoroStore((s) => s.mode);
  const timerStart = usePomodoroStore((s) => s.start);
  const timerPause = usePomodoroStore((s) => s.pause);

  const hasActive = Object.values(sounds).some((s) => s.active) || binaural.active;
  const isPaused = !hasActive && pausedSnapshot !== null;
  const activeSceneId = detectActiveSceneId(sounds, binaural);

  const handleSceneLoad = useCallback(
    (scene: (typeof SCENE_PRESETS)[number]) => {
      loadScenePreset(scene.sounds, scene.binaural);
    },
    [loadScenePreset]
  );

  const handleRandomize = useCallback(() => {
    randomizeMix();
  }, [randomizeMix]);

  const scrollToSection = useCallback((id: string) => {
    setOpen(false);
    // Small delay to let the panel close before scrolling
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 200);
  }, []);

  return (
    <>
      {/* Floating action button — mobile only, visible on mixer page */}
      <div className="fixed bottom-4 right-4 z-40 lg:hidden">
        <AnimatePresence mode="wait">
          {!open && (
            <motion.button
              key="fab"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setOpen(true)}
              className="relative flex size-14 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/25 text-white transition-transform hover:scale-105 active:scale-95 dark:bg-[#2DD4A8] dark:text-[#141418] dark:shadow-[#2DD4A8]/20"
              aria-label="Open tools panel"
            >
              <Layers className="size-6" />
              {/* Timer badge */}
              {timerRunning && (
                <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-secondary text-[8px] font-bold text-white dark:bg-[#F0C75E] dark:text-[#141418]">
                  <Timer className="size-2.5" />
                </span>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Slide-up panel */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />

            {/* Panel */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 350 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl border-t border-border bg-surface shadow-2xl dark:border-[#2E2E36] dark:bg-[#1E1E24] lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Quick tools"
            >
              {/* Drag handle */}
              <div className="flex justify-center pb-2 pt-3">
                <div className="h-1 w-10 rounded-full bg-border dark:bg-[#2E2E36]" />
              </div>

              {/* Header */}
              <div className="flex items-center justify-between px-5 pb-3">
                <h2 className="font-heading text-base font-bold text-text-primary dark:text-[#EDEDEF]">
                  Quick Tools
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary dark:text-[#9CA3AF] dark:hover:bg-[#28282F] dark:hover:text-[#EDEDEF]"
                  aria-label="Close tools panel"
                >
                  <X className="size-5" />
                </button>
              </div>

              {/* Content */}
              <div className="max-h-[60vh] overflow-y-auto px-5 pb-6">
                {/* Playback controls */}
                {(hasActive || isPaused) && (
                  <div className="mb-4 flex items-center gap-2">
                    <button
                      onClick={togglePlayPause}
                      className={clsx(
                        "flex flex-1 items-center justify-center gap-2 rounded-xl py-3 font-heading text-sm font-semibold transition-colors",
                        hasActive
                          ? "bg-primary/10 text-primary hover:bg-primary/15 dark:bg-[#2DD4A8]/10 dark:text-[#2DD4A8] dark:hover:bg-[#2DD4A8]/15"
                          : "bg-accent/10 text-accent hover:bg-accent/15 dark:bg-[#A89FD4]/10 dark:text-[#A89FD4] dark:hover:bg-[#A89FD4]/15"
                      )}
                    >
                      {hasActive ? (
                        <>
                          <Pause className="size-4" />
                          Pause All
                        </>
                      ) : (
                        <>
                          <Play className="ml-0.5 size-4" />
                          Resume
                        </>
                      )}
                    </button>
                  </div>
                )}

                {/* Pomodoro mini control */}
                {(timerRunning || timerRemaining > 0) && (
                  <div className="mb-4">
                    <div
                      className={clsx(
                        "flex items-center gap-3 rounded-xl border p-3",
                        timerMode === "work"
                          ? "border-primary/20 bg-primary/5 dark:border-[#2DD4A8]/20 dark:bg-[#2DD4A8]/5"
                          : "border-secondary/20 bg-secondary/5 dark:border-[#F0C75E]/20 dark:bg-[#F0C75E]/5"
                      )}
                    >
                      <Timer
                        className={clsx(
                          "size-5 shrink-0",
                          timerMode === "work"
                            ? "text-primary dark:text-[#2DD4A8]"
                            : "text-secondary dark:text-[#F0C75E]"
                        )}
                      />
                      <div className="flex-1">
                        <p
                          className={clsx(
                            "text-xs font-medium",
                            timerMode === "work"
                              ? "text-primary dark:text-[#2DD4A8]"
                              : "text-secondary dark:text-[#F0C75E]"
                          )}
                        >
                          {timerMode === "work" ? "Focus" : "Break"}
                        </p>
                        <p className="font-mono text-lg font-bold tabular-nums text-text-primary dark:text-[#EDEDEF]">
                          {formatTimerCompact(timerRemaining)}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          if (timerRunning) {
                            timerPause();
                          } else {
                            timerStart();
                          }
                        }}
                        className={clsx(
                          "flex size-10 items-center justify-center rounded-full transition-colors",
                          timerMode === "work"
                            ? "bg-primary text-white hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
                            : "bg-secondary text-white hover:bg-secondary-hover dark:bg-[#F0C75E] dark:text-[#141418] dark:hover:bg-[#C49A3A]"
                        )}
                        aria-label={timerRunning ? "Pause timer" : "Start timer"}
                      >
                        {timerRunning ? (
                          <Pause className="size-4" />
                        ) : (
                          <Play className="ml-0.5 size-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {/* Scene presets grid */}
                <div className="mb-4">
                  <h3 className="mb-2 font-heading text-xs font-semibold uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
                    Quick Scenes
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    {SCENE_PRESETS.map((scene) => {
                      const SceneIcon = SCENE_ICONS[scene.id] ?? CloudRain;
                      const isActive = activeSceneId === scene.id;
                      return (
                        <button
                          key={scene.id}
                          onClick={() => handleSceneLoad(scene)}
                          className={clsx(
                            "relative flex flex-col items-center gap-1 rounded-xl border p-3 transition-all active:scale-95",
                            isActive
                              ? "border-primary/40 bg-primary/5 dark:border-[#2DD4A8]/40 dark:bg-[#2DD4A8]/5"
                              : "border-border hover:border-primary/30 hover:bg-surface-hover dark:border-[#2E2E36] dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#28282F]"
                          )}
                          aria-pressed={isActive}
                        >
                          {isActive && (
                            <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-primary dark:bg-[#2DD4A8]">
                              <Check className="size-2.5 text-white dark:text-[#141418]" strokeWidth={3} />
                            </span>
                          )}
                          <SceneIcon
                            className={clsx(
                              "size-5",
                              isActive
                                ? "text-primary dark:text-[#2DD4A8]"
                                : "text-text-secondary dark:text-[#9CA3AF]"
                            )}
                          />
                          <span
                            className={clsx(
                              "text-center text-[11px] font-semibold leading-tight",
                              isActive
                                ? "text-primary dark:text-[#2DD4A8]"
                                : "text-text-primary dark:text-[#EDEDEF]"
                            )}
                          >
                            {scene.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Surprise Me */}
                <button
                  onClick={handleRandomize}
                  className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-secondary/50 py-3 font-heading text-sm font-semibold text-text-primary transition-all hover:border-secondary hover:bg-secondary/5 active:scale-[0.98] dark:border-[#F0C75E]/40 dark:text-[#EDEDEF] dark:hover:border-[#F0C75E]/70 dark:hover:bg-[#F0C75E]/5"
                >
                  <Shuffle className="size-4 text-secondary dark:text-[#F0C75E]" />
                  Surprise Me
                </button>

                {/* Jump to section buttons */}
                <div>
                  <h3 className="mb-2 font-heading text-xs font-semibold uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
                    Jump To
                  </h3>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => scrollToSection("pomodoro-section")}
                      className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-text-secondary transition-all hover:border-primary/30 hover:bg-surface-hover active:scale-95 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#28282F]"
                    >
                      <Timer className="size-5" />
                      <span className="text-[11px] font-semibold">Pomodoro</span>
                    </button>
                    <button
                      onClick={() => scrollToSection("sleep-section")}
                      className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-text-secondary transition-all hover:border-primary/30 hover:bg-surface-hover active:scale-95 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#28282F]"
                    >
                      <Bed className="size-5" />
                      <span className="text-[11px] font-semibold">Sleep</span>
                    </button>
                    <button
                      onClick={() => scrollToSection("breathing-section")}
                      className="flex flex-col items-center gap-1 rounded-xl border border-border p-3 text-text-secondary transition-all hover:border-primary/30 hover:bg-surface-hover active:scale-95 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-[#2DD4A8]/30 dark:hover:bg-[#28282F]"
                    >
                      <Wind className="size-5" />
                      <span className="text-[11px] font-semibold">Breathe</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default MobileToolsPanel;
