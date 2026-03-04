import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Play, Square, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useMixerStore } from "@/stores/useMixerStore";
import { SOUNDS } from "@/features/mixer/SOUNDS";
import { stopAll, playSound, resumeContext } from "@/lib/audio";
import WaveformBars from "@/features/mixer/WaveformBars";

function MiniPlayer() {
  const { activeSounds, isMasterPlaying, toggleMaster, clearAll } = useMixerStore();
  const activeIds = Object.keys(activeSounds);
  const hasActive = activeIds.length > 0;

  // Sync audio engine with store changes
  useEffect(() => {
    if (!hasActive || !isMasterPlaying) {
      stopAll();
      return;
    }
    activeIds.forEach((id) => {
      const sound = SOUNDS.find((s) => s.id === id);
      const active = activeSounds[id];
      if (sound && active) {
        playSound(id, sound.storageKey, active.volume);
      }
    });
  }, [JSON.stringify(activeSounds), isMasterPlaying]);

  async function handleToggle() {
    await resumeContext();
    toggleMaster();
  }

  const activeSoundNames = activeIds
    .slice(0, 3)
    .map((id) => SOUNDS.find((s) => s.id === id)?.name ?? id);

  return (
    <AnimatePresence>
      {hasActive && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", damping: 28, stiffness: 280 }}
          className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-800/60 bg-shelf-900/95 backdrop-blur-md"
        >
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4">
            {/* Left — sound info */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex-shrink-0 flex items-end gap-0.5 h-4">
                {isMasterPlaying ? (
                  <WaveformBars size="sm" />
                ) : (
                  <Volume2 className="size-4 text-slate-600" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">
                  {activeSoundNames.join(" · ")}
                  {activeIds.length > 3 && (
                    <span className="text-slate-500"> +{activeIds.length - 3}</span>
                  )}
                </p>
                <p className="text-xs font-mono text-slate-600">
                  {activeIds.length} layer{activeIds.length !== 1 ? "s" : ""}
                </p>
              </div>
            </div>

            {/* Center — controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggle}
                className="flex items-center gap-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 px-3 py-1.5 text-sm font-medium text-amber-400 hover:bg-amber-500/20 transition-colors"
                aria-label={isMasterPlaying ? "Pause" : "Play"}
              >
                {isMasterPlaying ? (
                  <Square className="size-4 fill-current" />
                ) : (
                  <Play className="size-4 fill-current" />
                )}
                {isMasterPlaying ? "Pause" : "Play"}
              </button>
            </div>

            {/* Right — actions */}
            <div className="flex items-center gap-2">
              <Link
                to="/mixer"
                className="text-xs text-slate-500 hover:text-amber-400 transition-colors"
              >
                Edit mix
              </Link>
              <button
                onClick={clearAll}
                className="text-xs text-slate-600 hover:text-red-400 transition-colors"
              >
                Clear
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default MiniPlayer;
