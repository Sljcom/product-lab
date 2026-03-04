import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MousePointerClick, SlidersHorizontal, Sparkles } from "lucide-react";

const ONBOARDING_KEY = "focusdrift-onboarding-dismissed";

const STEPS = [
  {
    icon: MousePointerClick,
    title: "Tap sounds to toggle",
    description: "Click any sound tile to start playing. Click again to stop.",
  },
  {
    icon: SlidersHorizontal,
    title: "Adjust the mix",
    description: "Drag sliders to set each sound's volume. Layer them to create your perfect soundscape.",
  },
  {
    icon: Sparkles,
    title: "Try a Scene Preset",
    description: "Use Quick Scenes in the sidebar for one-click curated soundscapes.",
  },
];

function OnboardingOverlay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const dismissed = localStorage.getItem(ONBOARDING_KEY);
      if (!dismissed) {
        // Small delay so the mixer loads first
        const timer = setTimeout(() => setVisible(true), 600);
        return () => clearTimeout(timer);
      }
    } catch {
      // localStorage not available — skip onboarding
    }
    return undefined;
  }, []);

  const dismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(ONBOARDING_KEY, "1");
    } catch {
      // Silently fail
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to FocusDrift"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative mx-4 w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-2xl dark:border-[#2E2E36] dark:bg-[#1E1E24]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={dismiss}
              className="absolute right-3 top-3 rounded-full p-1.5 text-text-muted transition-colors hover:bg-surface-hover hover:text-text-primary dark:text-[#9CA3AF] dark:hover:bg-[#28282F] dark:hover:text-[#EDEDEF]"
              aria-label="Close welcome guide"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="mb-5 text-center">
              <WelcomeIllustration />
              <h2 className="mt-3 font-heading text-lg font-bold text-text-primary dark:text-[#EDEDEF]">
                Welcome to FocusDrift
              </h2>
              <p className="mt-1 text-sm text-text-secondary dark:text-[#9CA3AF]">
                Here's how to mix your perfect soundscape
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-3">
              {STEPS.map((step, i) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 dark:bg-[#2DD4A8]/10">
                    <step.icon className="size-4 text-primary dark:text-[#2DD4A8]" />
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <p className="font-heading text-sm font-semibold text-text-primary dark:text-[#EDEDEF]">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-text-secondary dark:text-[#9CA3AF]">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <button
              onClick={dismiss}
              className="mt-5 w-full rounded-lg bg-primary py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
            >
              Got it, let's go
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function WelcomeIllustration() {
  return (
    <svg
      viewBox="0 0 120 60"
      className="mx-auto w-28"
      fill="none"
      aria-hidden="true"
    >
      {/* Three sound tiles in a row */}
      <rect
        x="5"
        y="12"
        width="30"
        height="36"
        rx="6"
        className="stroke-cat-nature dark:stroke-[#5DDBA8]"
        strokeWidth="1.5"
        opacity="0.5"
      />
      <rect
        x="45"
        y="8"
        width="30"
        height="44"
        rx="6"
        className="stroke-primary dark:stroke-[#2DD4A8]"
        strokeWidth="2"
      />
      <rect
        x="85"
        y="16"
        width="30"
        height="28"
        rx="6"
        className="stroke-accent dark:stroke-[#A89FD4]"
        strokeWidth="1.5"
        opacity="0.5"
      />

      {/* Sound wave lines inside center tile */}
      <line x1="54" y1="24" x2="54" y2="36" className="stroke-primary dark:stroke-[#2DD4A8]" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <line x1="58" y1="20" x2="58" y2="40" className="stroke-primary dark:stroke-[#2DD4A8]" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <line x1="62" y1="22" x2="62" y2="38" className="stroke-primary dark:stroke-[#2DD4A8]" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <line x1="66" y1="26" x2="66" y2="34" className="stroke-primary dark:stroke-[#2DD4A8]" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

      {/* Small sound wave inside left tile */}
      <circle cx="20" cy="30" r="5" className="stroke-cat-nature dark:stroke-[#5DDBA8]" strokeWidth="1" opacity="0.3" />
      <circle cx="20" cy="30" r="9" className="stroke-cat-nature dark:stroke-[#5DDBA8]" strokeWidth="0.8" opacity="0.15" />

      {/* Small note inside right tile */}
      <circle cx="100" cy="28" r="3" className="fill-accent dark:fill-[#A89FD4]" opacity="0.3" />
      <line x1="103" y1="28" x2="103" y2="20" className="stroke-accent dark:stroke-[#A89FD4]" strokeWidth="1.5" opacity="0.3" />
    </svg>
  );
}

export default OnboardingOverlay;
