"use client";

import clsx from "clsx";
import { motion } from "framer-motion";
import {
  CreditCard,
  Send,
  Printer,
  Truck,
  PackageCheck,
  Check,
} from "lucide-react";
import {
  ORDER_STATUS_LABELS,
  type OrderStatus as OrderStatusType,
} from "@/types/order";

interface OrderStatusProps {
  status: OrderStatusType;
}

const STEPS: OrderStatusType[] = [
  "paid",
  "submitted",
  "printing",
  "shipped",
  "delivered",
];

const STEP_ICONS: Record<OrderStatusType, React.ElementType> = {
  pending: CreditCard,
  paid: CreditCard,
  submitted: Send,
  printing: Printer,
  shipped: Truck,
  delivered: PackageCheck,
};

const STEP_DESCRIPTIONS: Record<OrderStatusType, string> = {
  pending: "Awaiting payment",
  paid: "Payment confirmed",
  submitted: "Sent to print partner",
  printing: "Your merch is being made",
  shipped: "On its way to you",
  delivered: "Enjoy your merch!",
};

// Pre-computed confetti positions (deterministic, avoids Math.random during render)
const CONFETTI_POSITIONS = [
  { x: "22%", y: "15%" },
  { x: "68%", y: "82%" },
  { x: "41%", y: "38%" },
  { x: "85%", y: "55%" },
  { x: "33%", y: "72%" },
  { x: "56%", y: "22%" },
  { x: "74%", y: "48%" },
  { x: "18%", y: "90%" },
];

export function OrderStatusTimeline({ status }: OrderStatusProps) {
  const currentIndex = STEPS.indexOf(status);
  const isDelivered = status === "delivered";

  return (
    <div className="relative">
      {/* Celebration particles for delivered */}
      {isDelivered && (
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {CONFETTI_POSITIONS.map((pos, i) => (
            <motion.div
              key={i}
              className={clsx(
                "absolute h-1.5 w-1.5 rounded-full",
                i % 4 === 0 && "bg-brand-400",
                i % 4 === 1 && "bg-accent-400",
                i % 4 === 2 && "bg-green-400",
                i % 4 === 3 && "bg-yellow-400"
              )}
              initial={{
                x: "50%",
                y: "50%",
                opacity: 0,
                scale: 0,
              }}
              animate={{
                x: pos.x,
                y: pos.y,
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 2,
                delay: 0.3 + i * 0.12,
                ease: "easeOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Desktop timeline (horizontal) */}
      <div className="hidden sm:block">
        <div className="flex items-start justify-between">
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[step];
            const isCompleted = i < currentIndex;
            const isCurrent = i === currentIndex;
            const isFuture = i > currentIndex;

            return (
              <div key={step} className="relative flex flex-1 flex-col items-center">
                {/* Connector line (between steps) */}
                {i < STEPS.length - 1 && (
                  <div className="absolute left-[calc(50%+20px)] right-[calc(-50%+20px)] top-5">
                    {/* Background track */}
                    <div className="h-0.5 w-full rounded-full bg-gray-200" />
                    {/* Filled track */}
                    {i < currentIndex && (
                      <motion.div
                        className="absolute inset-y-0 left-0 rounded-full bg-brand-500"
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{
                          duration: 0.5,
                          delay: 0.15 + i * 0.2,
                          ease: "easeOut",
                        }}
                      />
                    )}
                  </div>
                )}

                {/* Step circle */}
                <motion.div
                  className={clsx(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                    isCompleted &&
                      "border-brand-500 bg-brand-500 text-white",
                    isCurrent &&
                      "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400",
                    isFuture &&
                      "border-gray-200 bg-gray-50 text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-500"
                  )}
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.35,
                    delay: i * 0.1,
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                >
                  {isCompleted ? (
                    <Check className="h-5 w-5" strokeWidth={2.5} />
                  ) : (
                    <Icon className="h-4.5 w-4.5" />
                  )}

                  {/* Pulsing ring on current step */}
                  {isCurrent && (
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-brand-400"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.6, opacity: 0 }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeOut",
                      }}
                    />
                  )}
                </motion.div>

                {/* Label */}
                <motion.span
                  className={clsx(
                    "mt-2.5 text-center text-xs font-semibold leading-tight",
                    isCompleted && "text-brand-600",
                    isCurrent && "text-brand-700",
                    isFuture && "text-gray-400"
                  )}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.1 }}
                >
                  {ORDER_STATUS_LABELS[step]}
                </motion.span>

                {/* Description (only for current step) */}
                {isCurrent && (
                  <motion.span
                    className="mt-0.5 text-center text-[10px] text-gray-500"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {STEP_DESCRIPTIONS[step]}
                  </motion.span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile timeline (vertical) */}
      <div className="block sm:hidden">
        <div className="flex flex-col gap-0">
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[step];
            const isCompleted = i < currentIndex;
            const isCurrent = i === currentIndex;
            const isFuture = i > currentIndex;

            return (
              <div key={step} className="relative flex items-start gap-3">
                {/* Vertical connector + circle column */}
                <div className="flex flex-col items-center">
                  {/* Step circle */}
                  <motion.div
                    className={clsx(
                      "relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2",
                      isCompleted &&
                        "border-brand-500 bg-brand-500 text-white",
                      isCurrent &&
                        "border-brand-500 bg-brand-50 text-brand-600 dark:bg-brand-950 dark:text-brand-400",
                      isFuture &&
                        "border-gray-200 bg-gray-50 text-gray-400 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-500"
                    )}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.35,
                      delay: i * 0.1,
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                    }}
                  >
                    {isCompleted ? (
                      <Check className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}

                    {/* Pulsing ring on current step */}
                    {isCurrent && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-brand-400"
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          ease: "easeOut",
                        }}
                      />
                    )}
                  </motion.div>

                  {/* Vertical connector line */}
                  {i < STEPS.length - 1 && (
                    <div className="relative h-8 w-0.5 bg-gray-200">
                      {i < currentIndex && (
                        <motion.div
                          className="absolute inset-x-0 top-0 rounded-full bg-brand-500"
                          initial={{ height: 0 }}
                          animate={{ height: "100%" }}
                          transition={{
                            duration: 0.4,
                            delay: 0.15 + i * 0.2,
                            ease: "easeOut",
                          }}
                        />
                      )}
                    </div>
                  )}
                </div>

                {/* Text content */}
                <motion.div
                  className="pb-6 pt-1.5"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 + i * 0.1 }}
                >
                  <p
                    className={clsx(
                      "text-sm font-semibold leading-tight",
                      isCompleted && "text-brand-600",
                      isCurrent && "text-brand-700",
                      isFuture && "text-gray-400"
                    )}
                  >
                    {ORDER_STATUS_LABELS[step]}
                  </p>
                  {(isCurrent || isCompleted) && (
                    <p className="mt-0.5 text-xs text-gray-500">
                      {STEP_DESCRIPTIONS[step]}
                    </p>
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
