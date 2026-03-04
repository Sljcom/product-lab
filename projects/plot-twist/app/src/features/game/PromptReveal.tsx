import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { StoryPrompt } from "@/types/game";

interface PromptRevealProps {
  prompt: StoryPrompt;
  onComplete: () => void;
}

function PromptReveal({ prompt, onComplete }: PromptRevealProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [showReady, setShowReady] = useState(false);

  useEffect(() => {
    const len = prompt.text.length;
    const charDelay = Math.max(20, Math.min(40, 2000 / len));

    const interval = setInterval(() => {
      setVisibleChars((prev) => {
        if (prev >= len) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, charDelay);

    return () => clearInterval(interval);
  }, [prompt.text]);

  useEffect(() => {
    if (visibleChars >= prompt.text.length) {
      const timer = setTimeout(() => setShowReady(true), 500);
      return () => clearTimeout(timer);
    }
    return;
  }, [visibleChars, prompt.text.length]);

  useEffect(() => {
    if (showReady) {
      const timer = setTimeout(onComplete, 2500);
      return () => clearTimeout(timer);
    }
    return;
  }, [showReady, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-lg"
      >
        {/* Storybook card */}
        <div className="rounded-[var(--radius-card)] border border-violet-400/30 bg-gradient-to-br from-charcoal to-slate-soft p-8 shadow-[0_0_40px_rgba(124,58,237,0.1)]">
          <p className="text-sm text-violet-400 font-medium mb-4 uppercase tracking-wider">
            The Story Setup
          </p>
          <p className="font-heading text-xl sm:text-2xl font-semibold leading-relaxed">
            {prompt.text.slice(0, visibleChars)}
            {visibleChars < prompt.text.length && (
              <span className="inline-block w-0.5 h-5 bg-violet-400 ml-0.5 animate-pulse" />
            )}
          </p>
        </div>

        <AnimatePresence>
          {showReady && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-6 text-pink-500 font-heading font-bold text-lg"
            >
              Write your plot twist!
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

export default PromptReveal;
