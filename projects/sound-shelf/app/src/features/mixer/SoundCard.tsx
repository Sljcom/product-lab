import { useEffect, useRef } from "react";
import {
  CloudRain, CloudLightning, Waves, TreePine, Wind, Flame,
  Coffee, Keyboard, Car, Volume2, VolumeX, Music,
  Headphones, Moon, BookOpen, Disc3, Lock,
} from "lucide-react";
import clsx from "clsx";
import type { Sound } from "@/types/audio";
import { useMixerStore } from "@/stores/useMixerStore";
import { useAuthStore } from "@/stores/useAuthStore";
import * as audioLib from "@/lib/audio";
import WaveformBars from "./WaveformBars";
import { MAX_FREE_LAYERS, MAX_PRO_LAYERS } from "./SOUNDS";

const ICONS: Record<string, React.ElementType> = {
  CloudRain, CloudLightning, Waves, TreePine, Wind, Flame,
  Coffee, Keyboard, Car, Volume2, VolumeX, Music,
  Headphones, Moon, BookOpen, Disc3,
};

const ACCENT_COLORS: Record<string, string> = {
  nature: "#60A5FA",
  urban: "#A78BFA",
  noise: "#94A3B8",
  lofi: "#F59E0B",
};

interface SoundCardProps {
  sound: Sound;
  onUpgradeRequired: () => void;
}

function SoundCard({ sound, onUpgradeRequired }: SoundCardProps) {
  const { activeSounds, addSound, removeSound, setVolume } = useMixerStore();
  const { plan } = useAuthStore();

  const active = activeSounds[sound.id];
  const isActive = Boolean(active);
  const volume = active?.volume ?? sound.defaultVolume;
  const sliderRef = useRef<HTMLInputElement>(null);

  const maxLayers = plan === "pro" || plan === "business" ? MAX_PRO_LAYERS : MAX_FREE_LAYERS;
  const activeCount = Object.keys(activeSounds).length;
  const accentColor = ACCENT_COLORS[sound.category] ?? "#F59E0B";

  const IconComponent = ICONS[sound.icon] ?? Volume2;

  useEffect(() => {
    if (isActive) {
      audioLib.playSound(sound.id, sound.storageKey, volume).catch(() => {
        // audio error handled silently; state still tracks it
      });
    } else {
      audioLib.stopSound(sound.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive]);

  useEffect(() => {
    if (isActive) {
      audioLib.setVolume(sound.id, volume);
    }
  }, [isActive, sound.id, volume]);

  function handleToggle() {
    if (sound.isPro && plan === "free") {
      onUpgradeRequired();
      return;
    }
    if (!isActive && activeCount >= maxLayers) {
      onUpgradeRequired();
      return;
    }
    if (isActive) {
      removeSound(sound.id);
    } else {
      addSound(sound.id, sound.defaultVolume);
    }
  }

  function handleVolumeChange(e: React.ChangeEvent<HTMLInputElement>) {
    const val = Number(e.target.value) / 100;
    setVolume(sound.id, val);
  }

  const isPending = sound.isPro && plan === "free";

  return (
    <div
      className={clsx(
        "relative flex flex-col gap-3 rounded-xl border p-4 transition-all duration-200 cursor-pointer select-none",
        isActive
          ? "border-transparent bg-slate-800"
          : "border-slate-800 bg-slate-900 hover:border-slate-700"
      )}
      style={isActive ? { boxShadow: `0 0 0 1.5px ${accentColor}40` } : undefined}
      onClick={!isActive ? handleToggle : undefined}
    >
      {/* Pro badge overlay */}
      {isPending && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-slate-950/50">
          <div className="flex items-center gap-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 px-3 py-1.5">
            <Lock className="size-3 text-amber-400" />
            <span className="text-xs font-medium text-amber-400">Pro</span>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconComponent
            className="size-5"
            style={{ color: isActive ? accentColor : "#94A3B8" }}
          />
          <span
            className={clsx(
              "text-sm font-medium",
              isActive ? "text-white" : "text-slate-400"
            )}
          >
            {sound.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {isActive && <WaveformBars color={accentColor} className="h-4" />}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleToggle();
            }}
            aria-label={isActive ? `Stop ${sound.name}` : `Play ${sound.name}`}
            className={clsx(
              "size-7 rounded-full border text-xs font-bold transition-all duration-150",
              isActive
                ? "border-transparent bg-amber-500 text-slate-950 hover:bg-amber-400"
                : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-slate-200"
            )}
          >
            {isActive ? "■" : "▶"}
          </button>
        </div>
      </div>

      {/* Volume slider — only shown when active */}
      {isActive && (
        <div className="flex items-center gap-2">
          <VolumeX className="size-3 text-slate-600 shrink-0" />
          <input
            ref={sliderRef}
            type="range"
            min={0}
            max={100}
            value={Math.round(volume * 100)}
            onChange={handleVolumeChange}
            onClick={(e) => e.stopPropagation()}
            className="flex-1"
            aria-label={`${sound.name} volume`}
          />
          <Volume2 className="size-3 text-slate-600 shrink-0" />
          <span className="font-mono text-xs text-slate-500 w-7 text-right">
            {Math.round(volume * 100)}
          </span>
        </div>
      )}
    </div>
  );
}

export default SoundCard;
