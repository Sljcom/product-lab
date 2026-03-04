"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Upload,
  Wand2,
  Palette,
  Type,
  Layers,
  Clock,
  ChevronRight,
  ChevronLeft,
  X,
  Sparkles,
  Move,
  MousePointerClick,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useFocusTrap } from "@/lib/useFocusTrap";

const STORAGE_KEY = "mmm-onboarding-seen";

interface TourStep {
  title: string;
  description: string;
  Icon: LucideIcon;
  accent: string;
  iconBg: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    title: "Upload Your Photo",
    description:
      "Drag and drop an image or click to browse. We support JPG, PNG, and SVG up to 10MB. You can also remove the background with AI.",
    Icon: Upload,
    accent: "brand",
    iconBg: "bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400",
  },
  {
    title: "Generate with AI",
    description:
      "Describe what you want — \"a galaxy cat wizard\" or \"minimalist mountain sunset\" — and our AI creates 4 unique options for you. 5 free per day.",
    Icon: Wand2,
    accent: "violet",
    iconBg: "bg-violet-100 text-violet-600 dark:bg-violet-900/50 dark:text-violet-400",
  },
  {
    title: "Style Transfer",
    description:
      "Upload any photo and transform it into cartoon, pop art, watercolor, pixel art, line art, or sticker style. Your pet as a cartoon? Easy.",
    Icon: Palette,
    accent: "accent",
    iconBg: "bg-accent-100 text-accent-600 dark:bg-accent-900/50 dark:text-accent-400",
  },
  {
    title: "Add Text",
    description:
      "Add custom text with your choice of font, size, and color. Need ideas? Browse 165+ curated text suggestions by category.",
    Icon: Type,
    accent: "amber",
    iconBg: "bg-amber-100 text-amber-600 dark:bg-amber-900/50 dark:text-amber-400",
  },
  {
    title: "Design Templates",
    description:
      "Start from 20 pre-made SVG templates across 5 categories — quotes, patterns, nature, abstract, and seasonal. One click to apply.",
    Icon: Layers,
    accent: "emerald",
    iconBg: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/50 dark:text-emerald-400",
  },
  {
    title: "Design History",
    description:
      "Every design you create is saved here. Switch to a new product and re-apply any past design with one click — no re-uploading needed.",
    Icon: Clock,
    accent: "sky",
    iconBg: "bg-sky-100 text-sky-600 dark:bg-sky-900/50 dark:text-sky-400",
  },
];

const FINAL_TIPS: Array<{ Icon: LucideIcon; text: string }> = [
  { Icon: Move, text: "Drag your design on the canvas to reposition it" },
  { Icon: MousePointerClick, text: "Use corner handles to resize proportionally" },
  { Icon: Sparkles, text: "Cmd/Ctrl+Z to undo, Cmd/Ctrl+Shift+Z to redo" },
];

const emptySubscribe = () => () => {};

function useIsMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

function hasSeenTour(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function markTourSeen(): void {
  try {
    localStorage.setItem(STORAGE_KEY, "true");
  } catch {
    // localStorage unavailable
  }
}

export function OnboardingTour() {
  const mounted = useIsMounted();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [showFinalTips, setShowFinalTips] = useState(false);
  const focusTrapRef = useFocusTrap<HTMLDivElement>(visible);

  useEffect(() => {
    if (!mounted || hasSeenTour()) return;
    // Small delay so the page renders first
    const timer = setTimeout(() => setVisible(true), 800);
    return () => clearTimeout(timer);
  }, [mounted]);

  const handleClose = useCallback(() => {
    setVisible(false);
    markTourSeen();
  }, []);

  const handleNext = useCallback(() => {
    if (showFinalTips) {
      handleClose();
      return;
    }
    if (step < TOUR_STEPS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowFinalTips(true);
    }
  }, [step, showFinalTips, handleClose]);

  const handlePrev = useCallback(() => {
    if (showFinalTips) {
      setShowFinalTips(false);
      return;
    }
    if (step > 0) {
      setStep((s) => s - 1);
    }
  }, [step, showFinalTips]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!visible) return;
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowRight" || e.key === "Enter") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    },
    [visible, handleClose, handleNext, handlePrev]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!mounted) return null;

  const currentStep = TOUR_STEPS[step];
  const totalSteps = TOUR_STEPS.length + 1; // +1 for final tips
  const currentIndex = showFinalTips ? TOUR_STEPS.length : step;

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            aria-hidden="true"
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-[61] flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.div
              ref={focusTrapRef}
              className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
              role="dialog"
              aria-modal="true"
              aria-label="Design Studio tour"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                onClick={handleClose}
                className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600 dark:text-gray-500 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                aria-label="Skip tour"
              >
                <X className="h-4 w-4" />
              </button>

              <AnimatePresence mode="wait">
                {showFinalTips ? (
                  <FinalTipsCard key="final" />
                ) : (
                  currentStep && (
                    <StepCard key={step} step={currentStep} stepNumber={step + 1} />
                  )
                )}
              </AnimatePresence>

              {/* Footer: progress + navigation */}
              <div className="flex items-center justify-between border-t border-gray-100 px-5 py-3.5 dark:border-gray-800">
                {/* Progress dots */}
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === currentIndex
                          ? "w-5 bg-brand-500"
                          : i < currentIndex
                            ? "w-1.5 bg-brand-300"
                            : "w-1.5 bg-gray-200 dark:bg-gray-700"
                      }`}
                    />
                  ))}
                </div>

                {/* Nav buttons */}
                <div className="flex items-center gap-2">
                  {(step > 0 || showFinalTips) && (
                    <button
                      onClick={handlePrev}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Back
                    </button>
                  )}
                  <button
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 rounded-lg bg-brand-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-brand-700 hover:shadow"
                  >
                    {showFinalTips ? (
                      "Start Designing"
                    ) : step < TOUR_STEPS.length - 1 ? (
                      <>
                        Next
                        <ChevronRight className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        Almost done
                        <ChevronRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface StepCardProps {
  step: TourStep;
  stepNumber: number;
}

function StepCard({ step, stepNumber }: StepCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.2 }}
      className="px-6 pb-2 pt-6"
    >
      {/* Header badge */}
      <div className="mb-4 flex items-center gap-3">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${step.iconBg}`}>
          <step.Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Tool {stepNumber} of {TOUR_STEPS.length}
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{step.title}</h3>
        </div>
      </div>

      {/* Description */}
      <p className="mb-5 leading-relaxed text-gray-600 text-sm dark:text-gray-400">{step.description}</p>

      {/* Mini illustration: icon strip showing all tools with active highlighted */}
      <div className="flex items-center justify-center gap-2 rounded-xl bg-gray-50 py-3 dark:bg-gray-800/50">
        {TOUR_STEPS.map((s, i) => (
          <div
            key={i}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-300 ${
              i === stepNumber - 1
                ? `${s.iconBg} scale-110 shadow-sm`
                : "bg-gray-100 text-gray-300 dark:bg-gray-800 dark:text-gray-600"
            }`}
          >
            <s.Icon className="h-4 w-4" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function FinalTipsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.2 }}
      className="px-6 pb-2 pt-6"
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Pro tips
          </p>
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">Canvas Controls</h3>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3">
        {FINAL_TIPS.map((tip, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.2 }}
            className="flex items-start gap-3 rounded-lg bg-gray-50 p-3 dark:bg-gray-800/50"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-100 text-brand-600 dark:bg-brand-900/50 dark:text-brand-400">
              <tip.Icon className="h-3.5 w-3.5" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{tip.text}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
