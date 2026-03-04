import { useState } from "react";
import { Shield, Play, Square, Plus, X } from "lucide-react";
import clsx from "clsx";
import { useFocusMode } from "../../hooks/useFocusMode.ts";
import { useStorage } from "../../hooks/useStorage.ts";
import type { UserSettings } from "../../shared/types.ts";
import {
  DEFAULT_SETTINGS,
  MAX_FREE_BLOCKED_SITES,
} from "../../shared/constants.ts";

const DURATION_OPTIONS = [
  { label: "25 min", value: 25 },
  { label: "50 min", value: 50 },
  { label: "2 hours", value: 120 },
];

function formatRemaining(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const min = Math.floor(totalSec / 60);
  const sec = totalSec % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function FocusView() {
  const { focusMode, remainingMs, start, stop } = useFocusMode();
  const { value: settings } = useStorage<UserSettings>(
    "settings",
    DEFAULT_SETTINGS
  );
  const [selectedDuration, setSelectedDuration] = useState(25);
  const [isCustomDuration, setIsCustomDuration] = useState(false);
  const [customMinutes, setCustomMinutes] = useState("");
  const [newSite, setNewSite] = useState("");
  const [localBlockedSites, setLocalBlockedSites] = useState<string[]>(
    settings.blockedSites
  );

  function addSite() {
    const domain = newSite.trim().replace(/^(https?:\/\/)?(www\.)?/, "").replace(/\/.*$/, "");
    const isValidDomain = /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(domain);
    if (
      domain &&
      isValidDomain &&
      !localBlockedSites.includes(domain) &&
      localBlockedSites.length < MAX_FREE_BLOCKED_SITES
    ) {
      setLocalBlockedSites([...localBlockedSites, domain]);
      setNewSite("");
    }
  }

  function removeSite(domain: string) {
    setLocalBlockedSites(localBlockedSites.filter((s) => s !== domain));
  }

  // Active focus session view
  if (focusMode.active && remainingMs !== null) {
    const totalMs = focusMode.duration * 60 * 1000;
    const progress = 1 - remainingMs / totalMs;
    const circumference = 2 * Math.PI * 60;
    const strokeDashoffset = circumference * (1 - progress);

    return (
      <div className="flex flex-col items-center px-4 py-6">
        <Shield className="mb-2 h-5 w-5 text-primary" />
        <h2 className="mb-1 font-heading text-sm font-semibold text-text">
          Focus Mode Active
        </h2>
        <p className="mb-6 text-xs text-text-secondary">
          {focusMode.blockedSites.length} site
          {focusMode.blockedSites.length !== 1 ? "s" : ""} blocked
        </p>

        {/* Timer ring */}
        <div className="relative mb-6 h-36 w-36">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
            <circle
              cx="70"
              cy="70"
              r="60"
              stroke="var(--color-border)"
              strokeWidth="5"
              fill="none"
            />
            <circle
              cx="70"
              cy="70"
              r="60"
              stroke="var(--color-primary)"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-2xl font-semibold text-text">
              {formatRemaining(remainingMs)}
            </span>
            <span className="text-[10px] text-text-muted">remaining</span>
          </div>
        </div>

        <button
          onClick={stop}
          className="flex items-center gap-1.5 rounded-lg border border-border px-4 py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-error"
        >
          <Square className="h-3 w-3" />
          End Session
        </button>
      </div>
    );
  }

  // Setup view
  return (
    <div className="space-y-4 p-4">
      <div className="flex items-center gap-2">
        <Shield className="h-4 w-4 text-primary" />
        <h2 className="font-heading text-sm font-semibold text-text">
          Focus Mode
        </h2>
      </div>

      {/* Duration picker */}
      <div>
        <label className="mb-1.5 block text-xs text-text-secondary">
          Duration
        </label>
        <div className="flex gap-2">
          {DURATION_OPTIONS.map(({ label, value }) => (
            <button
              key={value}
              onClick={() => {
                setSelectedDuration(value);
                setIsCustomDuration(false);
              }}
              className={clsx(
                "flex-1 rounded-md border py-1.5 text-xs font-medium transition-colors",
                selectedDuration === value && !isCustomDuration
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-text-secondary hover:bg-surface-hover"
              )}
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => {
              setIsCustomDuration(true);
              setCustomMinutes("");
            }}
            className={clsx(
              "flex-1 rounded-md border py-1.5 text-xs font-medium transition-colors",
              isCustomDuration
                ? "border-primary bg-primary/10 text-primary"
                : "border-border text-text-secondary hover:bg-surface-hover"
            )}
          >
            Custom
          </button>
        </div>
        {isCustomDuration && (
          <div className="mt-1.5 flex items-center gap-1.5">
            <input
              type="number"
              min={5}
              max={480}
              value={customMinutes}
              onChange={(e) => {
                setCustomMinutes(e.target.value);
                const val = parseInt(e.target.value, 10);
                if (val >= 5 && val <= 480) {
                  setSelectedDuration(val);
                }
              }}
              placeholder="Minutes (5–480)"
              aria-label="Custom focus duration in minutes"
              className="flex-1 rounded-md border border-border bg-bg px-2.5 py-1.5 text-xs text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              autoFocus
            />
            <span className="text-[10px] text-text-muted">min</span>
          </div>
        )}
      </div>

      {/* Blocked sites */}
      <div>
        <label className="mb-1.5 block text-xs text-text-secondary">
          Block these sites ({localBlockedSites.length}/{MAX_FREE_BLOCKED_SITES})
        </label>
        <div className="space-y-1.5">
          {localBlockedSites.map((site) => (
            <div
              key={site}
              className="flex items-center justify-between rounded-md border border-border bg-surface px-2.5 py-1.5"
            >
              <span className="text-xs text-text">{site}</span>
              <button
                onClick={() => removeSite(site)}
                aria-label={`Remove ${site} from blocked sites`}
                className="text-text-muted transition-colors hover:text-error"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
        {localBlockedSites.length < MAX_FREE_BLOCKED_SITES && (
          <div className="mt-1.5 flex gap-1.5">
            <input
              type="text"
              value={newSite}
              onChange={(e) => setNewSite(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addSite();
              }}
              placeholder="e.g. reddit.com"
              className="flex-1 rounded-md border border-border bg-bg px-2.5 py-1.5 text-xs text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <button
              onClick={addSite}
              aria-label="Add site to block list"
              className="rounded-md border border-border p-1.5 text-text-secondary transition-colors hover:bg-surface-hover hover:text-primary"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Start button */}
      <button
        onClick={() => start(selectedDuration, localBlockedSites)}
        disabled={isCustomDuration && (selectedDuration < 5 || selectedDuration > 480 || !customMinutes)}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Play className="h-4 w-4" />
        Start Focus Session
      </button>
    </div>
  );
}

export default FocusView;
