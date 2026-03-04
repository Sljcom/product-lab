"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Tag, ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const STORAGE_KEY = "mmm-announcement-dismissed";

interface Announcement {
  id: string;
  message: string;
  highlight: string;
  ctaLabel: string;
  ctaHref: string;
}

const CURRENT_ANNOUNCEMENT: Announcement = {
  id: "welcome10-launch",
  message: "First order?",
  highlight: "Use code WELCOME10 for 10% off",
  ctaLabel: "Shop now",
  ctaHref: ROUTES.products,
};

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function isDismissed(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === CURRENT_ANNOUNCEMENT.id;
  } catch {
    return false;
  }
}

export function AnnouncementBar() {
  const mounted = useIsMounted();
  const [dismissed, setDismissed] = useState(false);

  const visible = mounted && !dismissed && !isDismissed();

  const handleDismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, CURRENT_ANNOUNCEMENT.id);
    } catch {
      // localStorage unavailable
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="overflow-hidden"
        >
          <div className="relative bg-gradient-to-r from-brand-600 via-brand-700 to-accent-700">
            <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 sm:px-6 lg:px-8">
              <Tag className="hidden h-3.5 w-3.5 shrink-0 text-brand-200 sm:block" />

              <p className="text-center text-sm font-medium text-white">
                <span className="text-white/80">{CURRENT_ANNOUNCEMENT.message}</span>{" "}
                <span className="font-bold">{CURRENT_ANNOUNCEMENT.highlight}</span>
              </p>

              <Link
                href={CURRENT_ANNOUNCEMENT.ctaHref}
                className="group hidden items-center gap-1 rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25 sm:inline-flex"
              >
                {CURRENT_ANNOUNCEMENT.ctaLabel}
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <button
                onClick={handleDismiss}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/60 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
                aria-label="Dismiss announcement"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
