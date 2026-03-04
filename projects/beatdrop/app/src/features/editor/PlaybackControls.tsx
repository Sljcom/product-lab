import { Play, Pause, Square, Volume2 } from "lucide-react";
import clsx from "clsx";
import Slider from "@/components/ui/Slider";
import { useBeatStore } from "@/stores/beat-store";
import { useAudioEngine } from "@/hooks/use-audio-engine";
import { MIN_BPM, MAX_BPM } from "@/lib/constants";

function PlaybackControls() {
  const {
    playbackState,
    bpm,
    masterVolume,
    setBpm,
    setMasterVolume,
  } = useBeatStore();

  const { handlePlay, handlePause, handleStop } = useAudioEngine();

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 p-3 sm:p-4 bg-bg-surface rounded-[var(--radius-lg)] border border-border">
      {/* Transport controls */}
      <div className="flex items-center gap-2">
        {playbackState === "playing" ? (
          <button
            onClick={handlePause}
            className="p-3 rounded-[var(--radius-md)] bg-violet text-white hover:bg-violet-hover hover:shadow-glow-violet transition-all"
            aria-label="Pause"
          >
            <Pause className="size-5" />
          </button>
        ) : (
          <button
            onClick={handlePlay}
            className={clsx(
              "p-3 rounded-[var(--radius-md)] transition-all",
              "bg-violet text-white hover:bg-violet-hover hover:shadow-glow-violet",
            )}
            aria-label="Play"
          >
            <Play className="size-5" />
          </button>
        )}
        <button
          onClick={handleStop}
          className="p-3 rounded-[var(--radius-md)] bg-bg-elevated text-text-muted hover:text-text-body hover:bg-border transition-all"
          aria-label="Stop"
        >
          <Square className="size-5" />
        </button>
      </div>

      {/* BPM slider */}
      <div className="flex-1 min-w-[140px] max-w-[200px]">
        <Slider
          value={bpm}
          min={MIN_BPM}
          max={MAX_BPM}
          label="BPM"
          displayValue={String(bpm)}
          onChange={setBpm}
        />
      </div>

      {/* Volume */}
      <div className="flex items-center gap-2 min-w-[120px]">
        <Volume2 className="size-4 text-text-muted shrink-0" />
        <Slider
          value={masterVolume}
          min={-40}
          max={0}
          step={1}
          onChange={setMasterVolume}
        />
      </div>
    </div>
  );
}

export default PlaybackControls;
