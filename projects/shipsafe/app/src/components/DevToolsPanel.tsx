"use client";

import { useState } from "react";
import { Wrench, X, Copy, Check, ExternalLink } from "lucide-react";
const STRIPE_TEST_CARDS = [
  { name: "Success", number: "4242 4242 4242 4242" },
  { name: "Decline", number: "4000 0000 0000 0002" },
  { name: "Auth Required", number: "4000 0025 0000 3155" },
] as const;

export function DevToolsPanel() {
  const [open, setOpen] = useState(false);
  const [copiedCard, setCopiedCard] = useState<string | null>(null);

  // Only show in development
  if (process.env.NODE_ENV !== "development") return null;

  async function copyCard(number: string) {
    await navigator.clipboard.writeText(number.replace(/\s/g, ""));
    setCopiedCard(number);
    setTimeout(() => setCopiedCard(null), 2000);
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="flex size-10 items-center justify-center rounded-full bg-gray-900 text-white shadow-lg transition-transform hover:scale-105"
          aria-label="Open dev tools"
        >
          <Wrench className="size-4" />
        </button>
      )}

      {open && (
        <div className="w-72 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">Dev Tools</h3>
            <button
              onClick={() => setOpen(false)}
              className="rounded p-1 text-gray-400 hover:bg-gray-100"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 space-y-3">
            {/* Stripe test cards */}
            <div>
              <p className="text-xs font-medium text-gray-500">
                Stripe Test Cards
              </p>
              <div className="mt-1 space-y-1">
                {STRIPE_TEST_CARDS.map((card) => (
                  <button
                    key={card.number}
                    onClick={() => copyCard(card.number)}
                    className="flex w-full items-center justify-between rounded-lg bg-gray-50 px-2.5 py-1.5 text-xs transition-colors hover:bg-gray-100"
                  >
                    <span className="font-medium text-gray-700">
                      {card.name}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-gray-500">
                      {card.number}
                      {copiedCard === card.number ? (
                        <Check className="size-3 text-safe" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <p className="text-xs font-medium text-gray-500">Local Services</p>
              <div className="mt-1 space-y-1">
                <a
                  href="http://localhost:54323"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 rounded-lg bg-gray-50 px-2.5 py-1.5 text-xs text-gray-700 hover:bg-gray-100"
                >
                  Supabase Studio
                  <ExternalLink className="size-3 text-gray-400" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
