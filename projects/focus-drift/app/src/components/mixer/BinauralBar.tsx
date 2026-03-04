import { useCallback } from "react";
import clsx from "clsx";
import { Headphones } from "lucide-react";
import { useMixerStore } from "@/stores/mixerStore";
import { BINAURAL_PRESETS } from "@/types";
import type { BinauralPreset } from "@/types";
import BinauralWaveform from "./BinauralWaveform";

function BinauralBar() {
  const binaural = useMixerStore((s) => s.binaural);
  const setBinaural = useMixerStore((s) => s.setBinaural);
  const toggleBinaural = useMixerStore((s) => s.toggleBinaural);

  const presets: BinauralPreset[] = ["alpha", "beta", "theta", "delta"];
  const binauralVolume = binaural.volume ?? 0.3;

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setBinaural({ volume: parseFloat(e.target.value) });
    },
    [setBinaural]
  );

  return (
    <div className="rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Headphones className="size-4 text-accent dark:text-[#A89FD4]" />
          <span className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
            Binaural Beats
          </span>
        </div>
        <button
          onClick={toggleBinaural}
          className={clsx(
            "relative h-6 w-11 rounded-full transition-colors",
            binaural.active ? "bg-accent dark:bg-[#A89FD4]" : "bg-border dark:bg-[#2E2E36]"
          )}
          aria-label={binaural.active ? "Disable binaural beats" : "Enable binaural beats"}
        >
          <span
            className={clsx(
              "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
              binaural.active ? "translate-x-5.5" : "translate-x-0.5"
            )}
          />
        </button>
      </div>

      {binaural.active && (
        <div className="flex gap-2">
          {presets.map((key) => {
            const preset = BINAURAL_PRESETS[key];
            const isActive = binaural.preset === key;

            return (
              <button
                key={key}
                onClick={() =>
                  setBinaural({
                    preset: key,
                    baseFrequency: preset.baseFrequency,
                    beatFrequency: preset.beatFrequency,
                  })
                }
                className={clsx(
                  "flex flex-1 flex-col items-center rounded-lg px-2 py-2 text-center transition-all",
                  isActive
                    ? "bg-accent/15 text-accent ring-1 ring-accent/30 dark:bg-[#A89FD4]/15 dark:text-[#A89FD4] dark:ring-[#A89FD4]/30"
                    : "text-text-secondary hover:bg-surface-hover dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
                )}
              >
                <span className="font-heading text-xs font-semibold">{preset.label}</span>
                <span className="text-[10px] opacity-70">{preset.hz}</span>
              </button>
            );
          })}
        </div>
      )}

      {binaural.active && (
        <div className="mt-3 flex items-center gap-2">
          <span className="shrink-0 text-[10px] font-medium text-accent dark:text-[#A89FD4]">
            Intensity
          </span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={binauralVolume}
            onChange={handleVolumeChange}
            className="slider-binaural w-full"
            style={{ "--slider-value": `${binauralVolume * 100}%` } as React.CSSProperties}
            aria-label={`Binaural beats intensity: ${Math.round(binauralVolume * 100)}%`}
          />
          <span className="w-8 shrink-0 text-right font-mono text-[10px] tabular-nums text-accent dark:text-[#A89FD4]">
            {Math.round(binauralVolume * 100)}%
          </span>
        </div>
      )}

      {binaural.active && (
        <BinauralWaveform
          preset={binaural.preset}
          className="mt-3 h-8 w-full rounded-lg"
        />
      )}

      {binaural.active && (
        <p className="mt-2 text-center text-xs text-text-muted dark:text-[#9CA3AF]">
          {BINAURAL_PRESETS[binaural.preset].description} — use headphones for best effect
        </p>
      )}
    </div>
  );
}

export default BinauralBar;
