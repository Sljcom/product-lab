"use client";

import { useState } from "react";
import { Settings, X } from "lucide-react";

// DevToolsPanel — only renders in development mode
// Safe to leave in source: renders null in production
export function DevToolsPanel() {
  const [isOpen, setIsOpen] = useState(false);

  if (process.env.NODE_ENV !== "development") return null;

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="fixed bottom-4 right-4 z-[9999] flex items-center gap-1.5 rounded-full bg-brand-charcoal px-3 py-2 text-xs font-mono text-white shadow-lg hover:bg-stone-700 transition-colors"
        aria-label="Toggle DevTools panel"
      >
        <Settings size={14} />
        DEV
      </button>

      {isOpen && (
        <div className="fixed bottom-14 right-4 z-[9998] w-72 rounded-2xl border border-stone-200 bg-white shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-stone-100 bg-brand-ivory px-4 py-3">
            <span className="font-mono text-xs font-semibold text-brand-charcoal">
              PrintParty DevTools
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-brand-charcoal transition-colors"
              aria-label="Close DevTools"
            >
              <X size={14} />
            </button>
          </div>

          <div className="p-4 space-y-4 text-xs font-mono">
            <div>
              <p className="font-semibold text-stone-500 mb-2 uppercase tracking-wider">Quick Links</p>
              <div className="space-y-1">
                {[
                  ["/", "Home"],
                  ["/create/bingo", "Bingo Generator"],
                  ["/create/wordsearch", "Word Search Generator"],
                  ["/pricing", "Pricing"],
                  ["/privacy", "Privacy Policy"],
                ].map(([href, label]) => (
                  <a
                    key={href}
                    href={href}
                    className="block text-brand-coral hover:underline"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-stone-500 mb-2 uppercase tracking-wider">Themes</p>
              <div className="flex flex-wrap gap-1">
                {["unicorn", "halloween", "christmas", "space", "dinosaur", "ocean"].map((theme) => (
                  <a
                    key={theme}
                    href={`/create/bingo?theme=${theme}`}
                    className="rounded bg-brand-peach px-2 py-0.5 text-brand-charcoal hover:bg-brand-coral/20 transition-colors"
                  >
                    {theme}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="font-semibold text-stone-500 mb-1 uppercase tracking-wider">Env</p>
              <p className="text-stone-600">
                NODE_ENV: <span className="text-brand-coral">{process.env.NODE_ENV}</span>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
