"use client";

import { useState, useEffect, useMemo, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Truck, Zap, CalendarCheck } from "lucide-react";
import clsx from "clsx";

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface EstimatedDeliveryProps {
  /** "detail" = full card for product detail page; "compact" = slim row for cart summary */
  variant?: "detail" | "compact";
}

/**
 * Print-on-demand production is typically 2-5 business days + 3-7 business days shipping.
 * We show a "production + shipping" window based on a deterministic daily cutoff (2 PM local).
 *
 * If the user orders before 2 PM, production starts today → we count from today.
 * If after 2 PM, production starts tomorrow → we count from tomorrow.
 */

const PRODUCTION_DAYS_MIN = 2;
const PRODUCTION_DAYS_MAX = 5;
const SHIPPING_DAYS_MIN = 3;
const SHIPPING_DAYS_MAX = 7;
const CUTOFF_HOUR = 14; // 2 PM local time

function addBusinessDays(date: Date, days: number): Date {
  const result = new Date(date);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    const day = result.getDay();
    if (day !== 0 && day !== 6) added++;
  }
  return result;
}

function formatDeliveryDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

function getTimeUntilCutoff(now: Date): {
  hours: number;
  minutes: number;
  seconds: number;
  isPastCutoff: boolean;
} {
  const cutoff = new Date(now);
  cutoff.setHours(CUTOFF_HOUR, 0, 0, 0);

  const diff = cutoff.getTime() - now.getTime();
  if (diff <= 0) {
    return { hours: 0, minutes: 0, seconds: 0, isPastCutoff: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds, isPastCutoff: false };
}

function pad2(n: number): string {
  return n.toString().padStart(2, "0");
}

export function EstimatedDelivery({ variant = "detail" }: EstimatedDeliveryProps) {
  const mounted = useIsMounted();
  const [now, setNow] = useState(() => new Date());

  // Tick every second (only after mount — useIsMounted gates rendering below)
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const delivery = useMemo(() => {

    const { hours, minutes, seconds, isPastCutoff } = getTimeUntilCutoff(now);

    // Production start: today if before cutoff, tomorrow if after
    const productionStart = new Date(now);
    if (isPastCutoff) {
      productionStart.setDate(productionStart.getDate() + 1);
    }

    const earliestDelivery = addBusinessDays(
      productionStart,
      PRODUCTION_DAYS_MIN + SHIPPING_DAYS_MIN
    );
    const latestDelivery = addBusinessDays(
      productionStart,
      PRODUCTION_DAYS_MAX + SHIPPING_DAYS_MAX
    );

    return {
      hours,
      minutes,
      seconds,
      isPastCutoff,
      earliestDate: formatDeliveryDate(earliestDelivery),
      latestDate: formatDeliveryDate(latestDelivery),
    };
  }, [now]);

  // Don't render anything during SSR to avoid hydration mismatch
  if (!mounted) return null;

  if (variant === "compact") {
    return (
      <div className="flex items-center gap-2 rounded-lg border border-green-100 bg-green-50/60 px-3 py-2 dark:border-green-900/40 dark:bg-green-950/30">
        <Truck className="h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
        <p className="text-xs font-medium text-green-700 dark:text-green-300">
          Est. delivery{" "}
          <span className="font-semibold">{delivery.earliestDate}</span>
          {" — "}
          <span className="font-semibold">{delivery.latestDate}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800/60">
      {/* Countdown or "order tomorrow" notice */}
      <AnimatePresence mode="wait">
        {!delivery.isPastCutoff ? (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-400">
              <Zap className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Order within{" "}
                <span className="inline-flex items-baseline gap-0.5 font-mono text-amber-600 dark:text-amber-400">
                  <CountdownUnit value={delivery.hours} label="h" />
                  <span className="text-gray-300 dark:text-gray-600">:</span>
                  <CountdownUnit value={delivery.minutes} label="m" />
                  <span className="text-gray-300 dark:text-gray-600">:</span>
                  <CountdownUnit value={delivery.seconds} label="s" />
                </span>
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                for same-day production start
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="next-day"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="flex items-start gap-3"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400">
              <Clock className="h-[18px] w-[18px]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                Production starts tomorrow
              </p>
              <p className="mt-0.5 text-xs text-gray-500 dark:text-gray-400">
                Today&apos;s cutoff (2:00 PM) has passed
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delivery date range */}
      <div className="mt-4 flex items-center gap-3 rounded-lg border border-dashed border-gray-200 bg-gray-50/80 px-3.5 py-2.5 dark:border-gray-700 dark:bg-gray-800/40">
        <CalendarCheck className="h-4 w-4 shrink-0 text-green-500" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-200">
            Estimated delivery
          </p>
          <p className="text-sm font-semibold text-green-600 dark:text-green-400">
            {delivery.earliestDate} — {delivery.latestDate}
          </p>
        </div>
      </div>

      {/* Timeline steps */}
      <div className="mt-4 flex items-center gap-0">
        {[
          { label: "Produced", icon: Zap, active: true },
          { label: "Shipped", icon: Truck, active: false },
          { label: "Delivered", icon: CalendarCheck, active: false },
        ].map((step, i) => (
          <div key={step.label} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div
                className={clsx(
                  "flex h-7 w-7 items-center justify-center rounded-full",
                  step.active
                    ? "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400"
                    : "bg-gray-100 text-gray-400 dark:bg-gray-700 dark:text-gray-500"
                )}
              >
                <step.icon className="h-3.5 w-3.5" />
              </div>
              <span
                className={clsx(
                  "mt-1 text-[10px] font-medium",
                  step.active
                    ? "text-brand-600 dark:text-brand-400"
                    : "text-gray-400 dark:text-gray-500"
                )}
              >
                {step.label}
              </span>
            </div>
            {i < 2 && (
              <div className="mx-1 h-px flex-1 bg-gray-200 dark:bg-gray-700" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <span className="inline-flex items-baseline">
      <span className="tabular-nums">{pad2(value)}</span>
      <span className="ml-px text-[10px] text-gray-400 dark:text-gray-500">
        {label}
      </span>
    </span>
  );
}
