import { useState } from "react";

export function DevToolsPanel() {
  const isDev = import.meta.env.MODE === "development";
  const [open, setOpen] = useState(false);

  if (!isDev) return null;

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[9999] flex size-10 items-center justify-center rounded-full bg-surface text-text-secondary shadow-lg ring-1 ring-border transition-transform hover:scale-105 active:scale-95"
        title="Dev Tools"
        aria-label="Toggle Dev Tools"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      </button>

      {open && (
        <div className="fixed bottom-16 right-4 z-[9998] w-72 rounded-xl bg-surface p-4 shadow-2xl ring-1 ring-border">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-text-muted">
              Dev Tools
            </span>
            <button onClick={() => setOpen(false)} className="text-text-muted hover:text-text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
            </button>
          </div>
          <div className="space-y-2 text-xs">
            <div className="rounded-lg bg-surface-light px-3 py-2 space-y-1">
              <p className="text-text-muted">Test Seeds</p>
              <p className="font-mono text-cyan-beat">Daily: check /play</p>
              <p className="font-mono text-text-secondary">Random: /play/1234567</p>
            </div>
            <div className="rounded-lg bg-surface-light px-3 py-2 space-y-1">
              <p className="text-text-muted">Controls</p>
              <p className="font-mono text-text-secondary">Easy: D, F</p>
              <p className="font-mono text-text-secondary">Med/Hard: D, F, J, K</p>
            </div>
            <p className="text-center text-[10px] text-text-muted pt-1">DEV ONLY</p>
          </div>
        </div>
      )}
    </>
  );
}
