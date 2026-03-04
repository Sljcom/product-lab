import { useCallback } from "react";
import { Volume, Volume1, Volume2, VolumeX } from "lucide-react";
import { useMixerStore } from "@/stores/mixerStore";

function VolumeIcon({ volume, className }: { volume: number; className?: string }) {
  if (volume === 0) return <VolumeX className={className} />;
  if (volume < 0.33) return <Volume className={className} />;
  if (volume < 0.66) return <Volume1 className={className} />;
  return <Volume2 className={className} />;
}

function MasterVolume() {
  const masterVolume = useMixerStore((s) => s.masterVolume);
  const setMasterVolume = useMixerStore((s) => s.setMasterVolume);
  const muteAll = useMixerStore((s) => s.muteAll);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setMasterVolume(parseFloat(e.target.value));
    },
    [setMasterVolume]
  );

  const handleMuteToggle = useCallback(() => {
    if (masterVolume > 0) {
      muteAll();
    } else {
      setMasterVolume(0.7);
    }
  }, [masterVolume, muteAll, setMasterVolume]);

  return (
    <div className="flex items-center gap-3 rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <button
        onClick={handleMuteToggle}
        className="text-text-secondary transition-colors hover:text-text-primary dark:text-[#9CA3AF] dark:hover:text-[#EDEDEF]"
        aria-label={masterVolume > 0 ? "Mute" : "Unmute"}
      >
        <VolumeIcon volume={masterVolume} className="size-5" />
      </button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={masterVolume}
        onChange={handleChange}
        className="flex-1"
        style={{ "--slider-value": `${masterVolume * 100}%` } as React.CSSProperties}
        aria-label="Master volume"
      />
      <span className="w-10 text-right font-mono text-sm tabular-nums text-text-muted dark:text-[#9CA3AF]">
        {Math.round(masterVolume * 100)}%
      </span>
    </div>
  );
}

export default MasterVolume;
