import { memo, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";
import clsx from "clsx";
import GridCell from "./GridCell";
import type { TrackColor, PatternRow, TrackDefinition } from "@/types/beat";
import { MAX_STEPS } from "@/lib/constants";

interface TrackRowProps {
  track: TrackDefinition;
  trackIndex: number;
  row: PatternRow;
  currentStep: number;
  isMuted: boolean;
  isSoloed: boolean;
  onToggleCell: (trackIndex: number, step: number) => void;
  onToggleMute: (trackIndex: number) => void;
  disabledSteps?: boolean;
}

const COLOR_TEXT: Record<TrackColor, string> = {
  violet: "text-violet",
  pink: "text-pink",
  cyan: "text-cyan",
  lime: "text-lime",
};

const TrackRow = memo(function TrackRow({
  track,
  trackIndex,
  row,
  currentStep,
  isMuted,
  isSoloed,
  onToggleCell,
  onToggleMute,
  disabledSteps = false,
}: TrackRowProps) {
  const handleMuteClick = useCallback(() => {
    onToggleMute(trackIndex);
  }, [trackIndex, onToggleMute]);

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {/* Track label + mute */}
      <div className="flex items-center gap-1.5 w-16 sm:w-20 shrink-0">
        <button
          onClick={handleMuteClick}
          className={clsx(
            "p-1 rounded-[var(--radius-sm)] transition-colors",
            isMuted
              ? "text-text-muted hover:text-text-body"
              : "text-text-body hover:text-text-bright",
          )}
          aria-label={`${isMuted ? "Unmute" : "Mute"} ${track.name}`}
        >
          {isMuted ? (
            <VolumeX className="size-3.5 sm:size-4" />
          ) : (
            <Volume2 className="size-3.5 sm:size-4" />
          )}
        </button>
        <span
          className={clsx(
            "text-[10px] sm:text-xs font-mono font-medium truncate",
            COLOR_TEXT[track.color],
            isSoloed && "underline",
          )}
        >
          {track.name}
        </span>
      </div>

      {/* Grid cells */}
      <div className="flex gap-[2px] sm:gap-[3px]">
        {Array.from({ length: MAX_STEPS }, (_, step) => (
          <GridCell
            key={step}
            active={row[step] ?? false}
            color={track.color}
            isCurrentStep={step === currentStep}
            trackIndex={trackIndex}
            step={step}
            onToggle={onToggleCell}
            disabled={disabledSteps}
          />
        ))}
      </div>
    </div>
  );
});

export default TrackRow;
