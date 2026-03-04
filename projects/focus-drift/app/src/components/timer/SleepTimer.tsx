import { Moon, X } from "lucide-react";
import clsx from "clsx";
import { useSleepTimer } from "@/hooks/useSleepTimer";

const SLEEP_PRESETS = [
  { minutes: 15, label: "15m" },
  { minutes: 30, label: "30m" },
  { minutes: 45, label: "45m" },
  { minutes: 60, label: "1h" },
  { minutes: 90, label: "1.5h" },
  { minutes: 120, label: "2h" },
];

function formatSleepTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  if (h > 0) {
    return `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function SleepTimer() {
  const { remaining, active, start, cancel } = useSleepTimer();

  return (
    <div className="rounded-xl bg-surface p-4 shadow-sm dark:bg-[#1E1E24]">
      <div className="mb-3 flex items-center gap-2">
        <Moon className="size-4 text-accent dark:text-[#A89FD4]" />
        <h3 className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
          Sleep Timer
        </h3>
      </div>

      {active ? (
        <div className="flex flex-col items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-2xl font-semibold text-accent dark:text-[#A89FD4]">
              {formatSleepTime(remaining)}
            </span>
          </div>
          <p className="text-center text-xs text-text-muted dark:text-[#9CA3AF]">
            Sounds will fade out when timer ends
          </p>
          <button
            onClick={cancel}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-text-secondary transition-colors hover:border-red-300 hover:text-red-500 dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-red-800 dark:hover:text-red-400"
            aria-label="Cancel sleep timer"
          >
            <X className="size-3" />
            Cancel
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2">
          {SLEEP_PRESETS.map((preset) => (
            <button
              key={preset.minutes}
              onClick={() => start(preset.minutes)}
              className={clsx(
                "rounded-lg border border-border px-2 py-2 text-center text-xs font-semibold transition-all",
                "text-text-secondary hover:border-accent/40 hover:bg-accent/5 hover:text-accent",
                "dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:border-[#A89FD4]/40 dark:hover:bg-[#A89FD4]/5 dark:hover:text-[#A89FD4]"
              )}
              aria-label={`Set sleep timer for ${preset.label}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default SleepTimer;
