"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, Shield, BarChart3, Megaphone, Settings2, Check, X } from "lucide-react";
import clsx from "clsx";
import { getConsent, setConsent } from "@/lib/consent";

function CookieIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Cookie body */}
      <circle cx="24" cy="24" r="20" fill="url(#cookieGrad)" />
      <circle cx="24" cy="24" r="20" stroke="var(--color-brand-300)" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
      {/* Chocolate chips */}
      <circle cx="16" cy="18" r="2.5" fill="var(--color-brand-700)" />
      <circle cx="28" cy="14" r="2" fill="var(--color-brand-700)" />
      <circle cx="22" cy="28" r="2.5" fill="var(--color-brand-700)" />
      <circle cx="32" cy="26" r="2" fill="var(--color-brand-700)" />
      <circle cx="18" cy="33" r="1.5" fill="var(--color-brand-600)" />
      {/* Crumble texture */}
      <circle cx="12" cy="26" r="1" fill="var(--color-brand-200)" opacity="0.6" />
      <circle cx="34" cy="18" r="1" fill="var(--color-brand-200)" opacity="0.6" />
      <circle cx="26" cy="36" r="0.8" fill="var(--color-brand-200)" opacity="0.5" />
      {/* Bite mark */}
      <path
        d="M38 10 C42 14, 42 20, 38 24"
        stroke="var(--color-brand-200)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.4"
      />
      {/* Shield overlay — tiny, bottom-right */}
      <g transform="translate(34, 34)">
        <path
          d="M0-6 C0-6 4-4 4-1 C4 3 0 6 0 6 C0 6 -4 3 -4-1 C-4-4 0-6 0-6Z"
          fill="var(--color-brand-500)"
          opacity="0.9"
        />
        <path
          d="M-1.5 0 L-0.5 1 L1.5-1"
          stroke="white"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <radialGradient id="cookieGrad" cx="0.35" cy="0.35" r="0.65">
          <stop offset="0%" stopColor="var(--color-brand-100)" />
          <stop offset="100%" stopColor="var(--color-brand-200)" />
        </radialGradient>
      </defs>
    </svg>
  );
}

interface CookieToggleProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  enabled: boolean;
  locked?: boolean;
  onChange: (value: boolean) => void;
}

function CookieToggle({ icon, label, description, enabled, locked, onChange }: CookieToggleProps) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{label}</span>
          <button
            type="button"
            role="switch"
            aria-checked={enabled}
            disabled={locked}
            onClick={() => onChange(!enabled)}
            className={clsx(
              "relative inline-flex h-5 w-9 shrink-0 rounded-full transition-colors duration-200",
              enabled ? "bg-brand-600" : "bg-gray-300 dark:bg-gray-600",
              locked ? "cursor-not-allowed opacity-60" : "cursor-pointer"
            )}
          >
            <span
              className={clsx(
                "pointer-events-none inline-block h-4 w-4 translate-y-0.5 rounded-full bg-white shadow-sm transition-transform duration-200",
                enabled ? "translate-x-4" : "translate-x-0.5"
              )}
            />
          </button>
        </div>
        <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">{description}</p>
      </div>
    </div>
  );
}

export function CookieConsent() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    return getConsent() === null;
  });
  const [showPreferences, setShowPreferences] = useState(false);
  const [functional, setFunctional] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  const handleAcceptAll = useCallback(() => {
    setConsent({ functional: true, analytics: true, marketing: true });
    setVisible(false);
  }, []);

  const handleRejectAll = useCallback(() => {
    setConsent({ functional: false, analytics: false, marketing: false });
    setVisible(false);
  }, []);

  const handleSavePreferences = useCallback(() => {
    setConsent({ functional, analytics, marketing });
    setVisible(false);
  }, [functional, analytics, marketing]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300, delay: 1 }}
          className="fixed inset-x-0 bottom-0 z-50"
        >
          {/* Backdrop shadow */}
          <div className="pointer-events-none absolute inset-x-0 -top-8 h-8 bg-gradient-to-t from-black/5 to-transparent" />

          <div className="border-t border-gray-200 bg-white/95 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/95">
            <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6">
              {/* Main banner */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                {/* Illustration + text */}
                <div className="flex flex-1 gap-3">
                  <CookieIllustration className="hidden h-12 w-12 shrink-0 sm:block" />
                  <div>
                    <h3 className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 dark:text-gray-100">
                      <Cookie className="h-4 w-4 text-brand-500 sm:hidden" />
                      We value your privacy
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                      We use cookies to enhance your experience. Essential cookies keep the site working.
                      Optional cookies help us improve and personalize your experience.{" "}
                      <a href="/privacy" className="font-medium text-brand-600 underline-offset-2 hover:underline">
                        Privacy Policy
                      </a>
                    </p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => setShowPreferences(!showPreferences)}
                    className="flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 transition-colors hover:border-gray-300 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:bg-gray-800"
                  >
                    <Settings2 className="h-3.5 w-3.5" />
                    Customize
                  </button>
                  <button
                    onClick={handleRejectAll}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
                  >
                    Reject All
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="rounded-lg bg-brand-600 px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
                  >
                    Accept All
                  </button>
                </div>
              </div>

              {/* Expandable preferences panel */}
              <AnimatePresence>
                {showPreferences && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50/80 p-4 dark:border-gray-700 dark:bg-gray-800/80">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <CookieToggle
                          icon={<Shield className="h-4 w-4" />}
                          label="Essential"
                          description="Required for the site to function. Cannot be disabled."
                          enabled={true}
                          locked
                          onChange={() => {}}
                        />
                        <CookieToggle
                          icon={<Cookie className="h-4 w-4" />}
                          label="Functional"
                          description="Remember your preferences and settings."
                          enabled={functional}
                          onChange={setFunctional}
                        />
                        <CookieToggle
                          icon={<BarChart3 className="h-4 w-4" />}
                          label="Analytics"
                          description="Help us understand how visitors use the site."
                          enabled={analytics}
                          onChange={setAnalytics}
                        />
                        <CookieToggle
                          icon={<Megaphone className="h-4 w-4" />}
                          label="Marketing"
                          description="Used to show relevant ads and promotions."
                          enabled={marketing}
                          onChange={setMarketing}
                        />
                      </div>
                      <div className="mt-4 flex justify-end gap-2 border-t border-gray-200 pt-3 dark:border-gray-700">
                        <button
                          onClick={() => setShowPreferences(false)}
                          className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-gray-500 transition-colors hover:bg-gray-200/60 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700/60 dark:hover:text-gray-200"
                        >
                          <X className="h-3 w-3" />
                          Cancel
                        </button>
                        <button
                          onClick={handleSavePreferences}
                          className="flex items-center gap-1 rounded-lg bg-brand-600 px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
                        >
                          <Check className="h-3 w-3" />
                          Save Preferences
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
