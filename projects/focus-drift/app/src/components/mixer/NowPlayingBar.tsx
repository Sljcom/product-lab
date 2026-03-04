import { useCallback, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume, Volume1, Volume2, VolumeX, Headphones, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_CATALOG } from "@/lib/sounds";
import { CATEGORY_DOT } from "@/lib/categoryColors";

function VolumeIcon({ volume, className }: { volume: number; className?: string }) {
  if (volume === 0) return <VolumeX className={className} />;
  if (volume < 0.33) return <Volume className={className} />;
  if (volume < 0.66) return <Volume1 className={className} />;
  return <Volume2 className={className} />;
}

function NowPlayingBar() {
  const sounds = useMixerStore((s) => s.sounds);
  const masterVolume = useMixerStore((s) => s.masterVolume);
  const binaural = useMixerStore((s) => s.binaural);
  const togglePlayPause = useMixerStore((s) => s.togglePlayPause);
  const muteAll = useMixerStore((s) => s.muteAll);
  const setMasterVolume = useMixerStore((s) => s.setMasterVolume);
  const pausedSnapshot = useMixerStore((s) => s.pausedSnapshot);
  const location = useLocation();
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const activeSounds = SOUND_CATALOG.filter((s) => sounds[s.id]?.active);
  const hasAnythingPlaying = activeSounds.length > 0 || binaural.active;
  const isPaused = !hasAnythingPlaying && pausedSnapshot !== null;
  const isVisible = (hasAnythingPlaying || isPaused) && location.pathname !== "/mix";

  const handleMuteToggle = useCallback(() => {
    if (masterVolume > 0) {
      muteAll();
    } else {
      setMasterVolume(0.7);
    }
  }, [masterVolume, muteAll, setMasterVolume]);

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setMasterVolume(parseFloat(e.target.value));
    },
    [setMasterVolume]
  );

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-lg dark:border-[#2E2E36] dark:bg-[#1E1E24]/95"
        >
          <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
            {/* Play/Pause button */}
            <button
              onClick={togglePlayPause}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
              aria-label={isPaused ? "Resume sounds" : "Pause sounds"}
            >
              {isPaused ? (
                <Play className="ml-0.5 size-3.5" />
              ) : (
                <Pause className="size-3.5" />
              )}
            </button>

            {/* Active sounds list */}
            <div className="flex min-w-0 flex-1 items-center gap-2 overflow-hidden">
              <div className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto">
                {activeSounds.map((sound) => (
                  <span
                    key={sound.id}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border bg-cream/80 px-2 py-0.5 text-[11px] font-medium text-text-secondary dark:border-[#2E2E36] dark:bg-[#141418]/80 dark:text-[#9CA3AF]"
                  >
                    <span className={clsx("size-1.5 rounded-full", CATEGORY_DOT[sound.category])} />
                    {sound.name}
                  </span>
                ))}
                {binaural.active && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-accent/30 bg-accent/5 px-2 py-0.5 text-[11px] font-medium text-accent dark:border-[#A89FD4]/30 dark:bg-[#A89FD4]/5 dark:text-[#A89FD4]">
                    <Headphones className="size-2.5" />
                    {binaural.preset.charAt(0).toUpperCase() + binaural.preset.slice(1)}
                  </span>
                )}
                {isPaused && (
                  <span className="shrink-0 text-[11px] italic text-text-muted dark:text-[#9CA3AF]">
                    Paused
                  </span>
                )}
              </div>
            </div>

            {/* Volume control with expandable slider */}
            <div
              className="relative flex shrink-0 items-center gap-1.5"
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <button
                onClick={handleMuteToggle}
                className="shrink-0 text-text-secondary transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
                aria-label={masterVolume > 0 ? "Mute" : "Unmute"}
              >
                <VolumeIcon volume={masterVolume} className="size-4" />
              </button>
              <AnimatePresence>
                {showVolumeSlider && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 80, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ duration: 0.15, ease: "easeInOut" }}
                    className="flex items-center overflow-hidden"
                  >
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={masterVolume}
                      onChange={handleVolumeChange}
                      className="w-full"
                      style={{ "--slider-value": `${masterVolume * 100}%` } as React.CSSProperties}
                      aria-label="Master volume"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              <span className="w-6 text-right font-mono text-[10px] tabular-nums text-text-muted dark:text-[#9CA3AF]">
                {Math.round(masterVolume * 100)}
              </span>
            </div>

            {/* Back to mixer link */}
            <Link
              to="/mix"
              className="flex shrink-0 items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:border-primary/40 hover:text-primary dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-[#2DD4A8]/40 dark:hover:text-[#2DD4A8]"
            >
              Mixer
              <ArrowRight className="size-3" />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default NowPlayingBar;
