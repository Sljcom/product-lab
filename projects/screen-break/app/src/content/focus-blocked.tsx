import { StrictMode, useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";

function FocusBlockedPage() {
  const [remainingMs, setRemainingMs] = useState<number | null>(null);
  const [totalDurationMs, setTotalDurationMs] = useState<number>(25 * 60 * 1000);
  const [overrideText, setOverrideText] = useState("");
  const [showOverride, setShowOverride] = useState(false);

  const blockedUrl = new URLSearchParams(window.location.search).get("url");
  const blockedDomain = blockedUrl
    ? new URL(blockedUrl).hostname.replace(/^www\./, "")
    : "this site";

  useEffect(() => {
    async function loadFocusState() {
      const result = await chrome.storage.local.get("focusMode");
      const focusMode = result["focusMode"] as {
        active: boolean;
        startedAt: number | null;
        duration: number;
      } | undefined;

      if (focusMode?.active && focusMode.startedAt) {
        const durationMs = focusMode.duration * 60 * 1000;
        setTotalDurationMs(durationMs);
        const endTime = focusMode.startedAt + durationMs;
        const remaining = endTime - Date.now();
        setRemainingMs(Math.max(0, remaining));
      }
    }

    loadFocusState();

    const interval = setInterval(() => {
      setRemainingMs((prev) => {
        if (prev === null) return null;
        const next = prev - 1000;
        if (next <= 0) {
          // Focus session ended — redirect to original URL
          if (blockedUrl) window.location.href = blockedUrl;
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [blockedUrl]);

  function formatTime(ms: number): string {
    const totalSec = Math.floor(ms / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = totalSec % 60;
    return `${min}:${sec.toString().padStart(2, "0")}`;
  }

  async function handleOverride() {
    if (overrideText.toLowerCase() === "break focus") {
      // End the focus session via message to background
      await chrome.runtime.sendMessage({ type: "end-focus-session" });
      if (blockedUrl) window.location.href = blockedUrl;
    }
  }

  const progress =
    remainingMs !== null
      ? Math.max(0, Math.min(1, remainingMs / totalDurationMs))
      : 1;
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-8">
      <div className="w-full max-w-md text-center">
        {/* Illustration */}
        <svg
          viewBox="0 0 200 160"
          className="mx-auto mb-8 h-32 w-48"
          fill="none"
        >
          {/* Bench */}
          <rect
            x="40"
            y="110"
            width="120"
            height="6"
            rx="3"
            fill="var(--color-primary)"
            opacity="0.3"
          />
          <rect
            x="55"
            y="116"
            width="4"
            height="24"
            rx="2"
            fill="var(--color-primary)"
            opacity="0.2"
          />
          <rect
            x="141"
            y="116"
            width="4"
            height="24"
            rx="2"
            fill="var(--color-primary)"
            opacity="0.2"
          />
          {/* Person sitting */}
          <circle cx="90" cy="72" r="12" fill="var(--color-primary)" opacity="0.6" />
          <rect
            x="82"
            y="84"
            width="16"
            height="26"
            rx="8"
            fill="var(--color-primary)"
            opacity="0.4"
          />
          {/* Book */}
          <rect
            x="100"
            y="90"
            width="14"
            height="10"
            rx="2"
            fill="var(--color-secondary)"
            opacity="0.6"
          />
          {/* Leaves/plant */}
          <path
            d="M155 90 Q160 70 170 75 Q165 85 155 90Z"
            fill="var(--color-success)"
            opacity="0.5"
          />
          <path
            d="M155 90 Q145 72 150 65 Q160 78 155 90Z"
            fill="var(--color-success)"
            opacity="0.35"
          />
        </svg>

        <h1 className="mb-2 font-heading text-2xl font-bold text-text">
          You&apos;re in focus mode
        </h1>
        <p className="mb-6 text-sm text-text-secondary">
          <span className="font-medium text-secondary">{blockedDomain}</span> is
          blocked during your focus session
        </p>

        {/* Timer ring */}
        <div className="relative mx-auto mb-6 h-48 w-48">
          <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="var(--color-border)"
              strokeWidth="6"
              fill="none"
            />
            <circle
              cx="100"
              cy="100"
              r="90"
              stroke="var(--color-primary)"
              strokeWidth="6"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-linear"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-semibold text-text">
              {remainingMs !== null ? formatTime(remainingMs) : "--:--"}
            </span>
            <span className="text-xs text-text-muted">remaining</span>
          </div>
        </div>

        {/* End session link */}
        <button
          onClick={() => setShowOverride(true)}
          className="mb-4 text-xs text-text-muted underline decoration-dotted underline-offset-2 transition-colors hover:text-text-secondary"
        >
          Need to end your session?
        </button>

        {showOverride && (
          <div className="mt-4 rounded-lg border border-border bg-surface p-4">
            <p className="mb-2 text-xs text-text-secondary">
              Type <strong className="text-secondary">break focus</strong> to
              end your session early
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={overrideText}
                onChange={(e) => setOverrideText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleOverride();
                }}
                placeholder="Type here..."
                className="flex-1 rounded-md border border-border bg-bg px-3 py-1.5 text-sm text-text placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                autoFocus
              />
              <button
                onClick={handleOverride}
                className="rounded-md bg-error/10 px-3 py-1.5 text-sm font-medium text-error transition-colors hover:bg-error/20"
              >
                End
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <FocusBlockedPage />
    </StrictMode>
  );
}
