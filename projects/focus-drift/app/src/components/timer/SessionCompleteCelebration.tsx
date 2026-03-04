import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ArrowRight } from "lucide-react";
import { usePomodoroStore } from "@/stores/pomodoroStore";

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const rm = m % 60;
  return rm > 0 ? `${h}h ${rm}m` : `${h}h`;
}

/** Radiating sound wave rings — the core celebration animation */
function CelebrationWaves() {
  const rings = [0, 1, 2, 3, 4];

  return (
    <svg
      viewBox="0 0 200 200"
      className="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 sm:size-80"
      fill="none"
      aria-hidden="true"
    >
      {rings.map((i) => (
        <motion.circle
          key={i}
          cx="100"
          cy="100"
          r="20"
          stroke="currentColor"
          strokeWidth={2 - i * 0.3}
          className="text-primary dark:text-[#2DD4A8]"
          initial={{ r: 20, opacity: 0.6 }}
          animate={{ r: 95, opacity: 0 }}
          transition={{
            duration: 2.5,
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
      {/* Central glow */}
      <motion.circle
        cx="100"
        cy="100"
        r="12"
        className="fill-primary/20 dark:fill-[#2DD4A8]/20"
        initial={{ r: 10, opacity: 0.8 }}
        animate={{ r: 16, opacity: 0.3 }}
        transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
      <motion.circle
        cx="100"
        cy="100"
        r="6"
        className="fill-primary dark:fill-[#2DD4A8]"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
      />
    </svg>
  );
}

/** Floating particles for extra delight */
function CelebrationParticles() {
  const particles = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2;
    const distance = 80 + Math.random() * 40;
    return {
      id: i,
      endX: Math.cos(angle) * distance,
      endY: Math.sin(angle) * distance,
      size: 3 + Math.random() * 3,
      delay: Math.random() * 0.5,
      duration: 1.5 + Math.random() * 1,
    };
  });

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute left-1/2 top-1/2 rounded-full bg-secondary dark:bg-[#F0C75E]"
          style={{ width: p.size, height: p.size }}
          initial={{ x: 0, y: 0, opacity: 0.9, scale: 1 }}
          animate={{ x: p.endX, y: p.endY, opacity: 0, scale: 0.3 }}
          transition={{
            duration: p.duration,
            delay: 0.3 + p.delay,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}

function SessionCompleteCelebration() {
  const showCelebration = usePomodoroStore((s) => s.showCelebration);
  const celebrationData = usePomodoroStore((s) => s.celebrationData);
  const dismissCelebration = usePomodoroStore((s) => s.dismissCelebration);
  const start = usePomodoroStore((s) => s.start);
  const [visible, setVisible] = useState(false);

  // Sync visibility with store state
  useEffect(() => {
    if (showCelebration) {
      setVisible(true);
    }
  }, [showCelebration]);

  const handleDismiss = useCallback(() => {
    setVisible(false);
    // Wait for exit animation before clearing store
    setTimeout(() => dismissCelebration(), 400);
  }, [dismissCelebration]);

  const handleStartBreak = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      dismissCelebration();
      start();
    }, 400);
  }, [dismissCelebration, start]);

  // Auto-dismiss after 8 seconds
  useEffect(() => {
    if (!showCelebration) return undefined;
    const timer = setTimeout(handleDismiss, 8000);
    return () => clearTimeout(timer);
  }, [showCelebration, handleDismiss]);

  // Dismiss on Escape key
  useEffect(() => {
    if (!showCelebration) return undefined;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleDismiss();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [showCelebration, handleDismiss]);

  if (!celebrationData) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-cream/80 backdrop-blur-md dark:bg-[#141418]/80"
          onClick={handleDismiss}
          role="dialog"
          aria-label="Focus session complete"
        >
          {/* Background animation */}
          <CelebrationWaves />
          <CelebrationParticles />

          {/* Content card */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: -10 }}
            transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 mx-4 flex max-w-sm flex-col items-center rounded-2xl border border-primary/20 bg-surface p-8 shadow-xl dark:border-[#2DD4A8]/20 dark:bg-[#1E1E24]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Trophy icon with animated entrance */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
              className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-primary/10 dark:bg-[#2DD4A8]/10"
            >
              <Trophy className="size-8 text-primary dark:text-[#2DD4A8]" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="font-heading text-xl font-bold text-text-primary dark:text-[#EDEDEF]"
            >
              Session Complete!
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-3 flex items-center gap-4"
            >
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-primary dark:text-[#2DD4A8]">
                  #{celebrationData.sessionNumber}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
                  Session
                </p>
              </div>
              <div className="h-8 w-px bg-border dark:bg-[#2E2E36]" />
              <div className="text-center">
                <p className="font-mono text-2xl font-bold text-secondary dark:text-[#F0C75E]">
                  {formatDuration(celebrationData.durationSeconds)}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-text-muted dark:text-[#9CA3AF]">
                  Focused
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="mt-6 flex gap-3"
            >
              <button
                onClick={handleStartBreak}
                className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-heading text-sm font-semibold text-white transition-colors hover:bg-primary-hover dark:bg-[#2DD4A8] dark:text-[#141418] dark:hover:bg-[#25B890]"
              >
                Start Break
                <ArrowRight className="size-3.5" />
              </button>
              <button
                onClick={handleDismiss}
                className="rounded-lg border border-border px-4 py-2.5 font-heading text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover dark:border-[#2E2E36] dark:text-[#9CA3AF] dark:hover:bg-[#28282F]"
              >
                Dismiss
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-4 text-[11px] text-text-muted dark:text-[#9CA3AF]"
            >
              Press Escape or click outside to dismiss
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default SessionCompleteCelebration;
