import { useCallback, memo } from "react";
import clsx from "clsx";
import { Star, Lock, Unlock, Disc3 } from "lucide-react";
import { useMixerStore } from "@/stores/mixerStore";
import { SOUND_ICON_MAP } from "@/components/illustrations/SoundIcons";
import { CATEGORY_BORDER_LEFT, CATEGORY_BG_LIGHT, CATEGORY_TEXT, CATEGORY_SLIDER, CATEGORY_EQ_BAR, CATEGORY_CHIP } from "@/lib/categoryColors";
import type { Sound } from "@/types";

const VOLUME_PRESETS = [
  { label: "Low", value: 0.25 },
  { label: "Mid", value: 0.5 },
  { label: "High", value: 0.75 },
] as const;

interface SoundTileProps {
  sound: Sound;
  onPreviewStart: (soundId: string) => void;
  onPreviewStop: () => void;
}

function SoundTile({ sound, onPreviewStart, onPreviewStop }: SoundTileProps) {
  const soundState = useMixerStore((s) => s.sounds[sound.id]);
  const toggleSound = useMixerStore((s) => s.toggleSound);
  const setSoundVolume = useMixerStore((s) => s.setSoundVolume);
  const toggleFavorite = useMixerStore((s) => s.toggleFavorite);
  const toggleLock = useMixerStore((s) => s.toggleLock);
  const soloSound = useMixerStore((s) => s.soloSound);
  const isFavorite = useMixerStore((s) => s.favorites.includes(sound.id));
  const isLocked = useMixerStore((s) => s.lockedSounds.includes(sound.id));
  const isSoloed = useMixerStore((s) => s.soloState?.soundId === sound.id);

  const active = soundState?.active ?? false;
  const volume = soundState?.volume ?? 0.5;

  const IconComponent = SOUND_ICON_MAP[sound.id];

  const handleVolumeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setSoundVolume(sound.id, parseFloat(e.target.value));
    },
    [setSoundVolume, sound.id]
  );

  const handleFavoriteToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      toggleFavorite(sound.id);
    },
    [toggleFavorite, sound.id]
  );

  const handleLockToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      toggleLock(sound.id);
    },
    [toggleLock, sound.id]
  );

  const handleMouseEnter = useCallback(() => {
    if (!active) {
      onPreviewStart(sound.id);
    }
  }, [active, onPreviewStart, sound.id]);

  const handleMouseLeave = useCallback(() => {
    onPreviewStop();
  }, [onPreviewStop]);

  const handleSoloToggle = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      soloSound(sound.id);
    },
    [soloSound, sound.id]
  );

  // Stop preview when clicking to toggle the sound on
  // Shift+click triggers solo instead of toggle
  const handleToggleWithPreview = useCallback(
    (e: React.MouseEvent) => {
      onPreviewStop();
      if (e.shiftKey && active) {
        soloSound(sound.id);
      } else {
        toggleSound(sound.id);
      }
    },
    [onPreviewStop, toggleSound, soloSound, sound.id, active]
  );

  return (
    <div
      className={clsx(
        "group relative rounded-xl border-l-4 p-4 transition-all duration-200",
        CATEGORY_BORDER_LEFT[sound.category],
        active
          ? clsx(CATEGORY_BG_LIGHT[sound.category], "shadow-md dark:shadow-lg dark:shadow-black/20")
          : "bg-surface hover:bg-surface-hover dark:bg-[#1E1E24] dark:hover:bg-[#28282F]",
        "border border-border dark:border-[#2E2E36]",
        isLocked && active && "ring-1 ring-secondary/30 dark:ring-[#F0C75E]/30",
        isSoloed && "ring-2 ring-primary/50 dark:ring-[#2DD4A8]/50"
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        onClick={handleFavoriteToggle}
        className={clsx(
          "absolute right-2 top-2 rounded-full p-1 transition-all",
          isFavorite
            ? "text-secondary dark:text-[#F0C75E]"
            : "text-text-muted/0 hover:text-text-muted dark:text-[#9CA3AF]/0 dark:hover:text-[#9CA3AF]",
          "group-hover:text-text-muted dark:group-hover:text-[#9CA3AF]"
        )}
        aria-label={`${isFavorite ? "Remove from" : "Add to"} favorites`}
      >
        <Star
          className="size-3.5 transition-transform hover:scale-110"
          fill={isFavorite ? "currentColor" : "none"}
          strokeWidth={2}
        />
      </button>

      <button
        onClick={handleToggleWithPreview}
        className="flex w-full items-center gap-3 text-left"
        aria-label={`${active ? (isSoloed ? "Un-solo" : "Stop") : "Play"} ${sound.name}: ${sound.description}${active ? ". Shift+click to solo" : ""}`}
      >
        <div className={clsx("flex-shrink-0", CATEGORY_TEXT[sound.category])}>
          {IconComponent ? <IconComponent className="size-8" /> : null}
        </div>
        <div className="min-w-0 flex-1">
          <span
            className={clsx(
              "block truncate font-heading text-sm font-semibold transition-colors",
              active ? "text-text-primary dark:text-[#EDEDEF]" : "text-text-secondary dark:text-[#9CA3AF]"
            )}
          >
            {sound.name}
          </span>
          {!active && (
            <span className="block truncate text-[11px] leading-tight text-text-muted dark:text-[#9CA3AF]/70">
              {sound.description}
            </span>
          )}
        </div>
        {active && (
          <div className="flex h-4 items-end gap-px" aria-hidden="true">
            <div className={clsx("w-[3px] rounded-full animate-eq-bar-1", CATEGORY_EQ_BAR[sound.category])} />
            <div className={clsx("w-[3px] rounded-full animate-eq-bar-2", CATEGORY_EQ_BAR[sound.category])} />
            <div className={clsx("w-[3px] rounded-full animate-eq-bar-3", CATEGORY_EQ_BAR[sound.category])} />
          </div>
        )}
      </button>

      {active && (
        <div className="mt-3 space-y-1.5">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={handleVolumeChange}
              className={clsx("w-full", CATEGORY_SLIDER[sound.category])}
              style={{ "--slider-value": `${volume * 100}%` } as React.CSSProperties}
              aria-label={`${sound.name} volume: ${Math.round(volume * 100)}%`}
            />
            <span className={clsx(
              "w-8 shrink-0 text-right font-mono text-[10px] tabular-nums",
              CATEGORY_TEXT[sound.category]
            )}>
              {Math.round(volume * 100)}%
            </span>
            <button
              onClick={handleSoloToggle}
              className={clsx(
                "shrink-0 rounded-md p-1 transition-all",
                isSoloed
                  ? "text-primary dark:text-[#2DD4A8]"
                  : "text-text-muted/40 hover:text-text-muted dark:text-[#9CA3AF]/40 dark:hover:text-[#9CA3AF]"
              )}
              aria-label={isSoloed ? `Un-solo ${sound.name}` : `Solo ${sound.name} (mute all other sounds)`}
              title={isSoloed ? "Solo active — click to restore mix" : "Solo — hear only this sound (Shift+click)"}
            >
              <Disc3 className="size-3.5" />
            </button>
            <button
              onClick={handleLockToggle}
              className={clsx(
                "shrink-0 rounded-md p-1 transition-all",
                isLocked
                  ? "text-secondary dark:text-[#F0C75E]"
                  : "text-text-muted/40 hover:text-text-muted dark:text-[#9CA3AF]/40 dark:hover:text-[#9CA3AF]"
              )}
              aria-label={isLocked ? `Unlock ${sound.name} (protected from scene presets and randomize)` : `Lock ${sound.name} (protect from scene presets and randomize)`}
              title={isLocked ? "Locked — won't change on randomize/scene load" : "Lock to protect from randomize and scene presets"}
            >
              {isLocked ? (
                <Lock className="size-3.5" />
              ) : (
                <Unlock className="size-3.5" />
              )}
            </button>
          </div>
          {/* Volume quick-set pills */}
          <div className="flex gap-1">
            {VOLUME_PRESETS.map((preset) => {
              const isActive = Math.round(volume * 100) === Math.round(preset.value * 100);
              return (
                <button
                  key={preset.label}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSoundVolume(sound.id, preset.value);
                  }}
                  className={clsx(
                    "flex-1 rounded-md py-0.5 text-[9px] font-semibold transition-all",
                    isActive
                      ? CATEGORY_CHIP[sound.category]
                      : "text-text-muted hover:text-text-secondary dark:text-[#9CA3AF]/60 dark:hover:text-[#9CA3AF]"
                  )}
                  aria-label={`Set ${sound.name} volume to ${Math.round(preset.value * 100)}%`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default memo(SoundTile);
