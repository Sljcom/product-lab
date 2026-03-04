import { useCallback } from "react";
import TrackRow from "./TrackRow";
import { useBeatStore } from "@/stores/beat-store";
import { getKit } from "@/lib/audio/kits";

function StepGrid() {
  const {
    pattern,
    kitId,
    currentStep,
    trackMuted,
    trackSolo,
    toggleCell,
    toggleTrackMute,
  } = useBeatStore();

  const kit = getKit(kitId);

  const handleToggleCell = useCallback(
    (trackIndex: number, step: number) => {
      toggleCell(trackIndex, step);
    },
    [toggleCell],
  );

  const handleToggleMute = useCallback(
    (trackIndex: number) => {
      toggleTrackMute(trackIndex);
    },
    [toggleTrackMute],
  );

  return (
    <div className="flex flex-col gap-[2px] sm:gap-1 p-3 sm:p-4 bg-bg-surface rounded-[var(--radius-lg)] border border-border">
      {kit.tracks.map((track, trackIndex) => (
        <TrackRow
          key={track.name}
          track={track}
          trackIndex={trackIndex}
          row={pattern[trackIndex] ?? []}
          currentStep={currentStep}
          isMuted={trackMuted[trackIndex] ?? false}
          isSoloed={trackSolo === trackIndex}
          onToggleCell={handleToggleCell}
          onToggleMute={handleToggleMute}
        />
      ))}
    </div>
  );
}

export default StepGrid;
