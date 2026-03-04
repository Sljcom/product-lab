"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Paintbrush, Wand2, Palette, ImagePlus } from "lucide-react";

interface AILoadingStateProps {
  variant: "generate" | "style" | "img2img";
  styleName?: string;
}

const GENERATE_MESSAGES = [
  "Imagining your design...",
  "Mixing colors and shapes...",
  "Refining the details...",
  "Almost there...",
];

const STYLE_MESSAGES = [
  "Analyzing your photo...",
  "Applying artistic style...",
  "Blending the magic...",
  "Final touches...",
];

const IMG2IMG_MESSAGES = [
  "Analyzing your reference image...",
  "Reimagining with your prompt...",
  "Blending original and new vision...",
  "Generating 4 variations...",
  "Almost there...",
];

export function AILoadingState({ variant, styleName }: AILoadingStateProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages =
    variant === "generate"
      ? GENERATE_MESSAGES
      : variant === "img2img"
        ? IMG2IMG_MESSAGES
        : STYLE_MESSAGES;

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [messages.length]);

  const Icon = variant === "generate" ? Wand2 : variant === "img2img" ? ImagePlus : Paintbrush;

  return (
    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-brand-50/50 via-white to-accent-50/50 px-6 py-10 dark:border-gray-700 dark:from-brand-950/30 dark:via-gray-900 dark:to-accent-950/30">
      {/* Background pulse rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          className="absolute h-32 w-32 rounded-full border border-brand-200/40"
          animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
        />
        <motion.div
          className="absolute h-32 w-32 rounded-full border border-accent-200/40"
          animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 0.8 }}
        />
        <motion.div
          className="absolute h-32 w-32 rounded-full border border-brand-200/30"
          animate={{ scale: [1, 1.8, 1.8], opacity: [0.4, 0, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut", delay: 1.6 }}
        />
      </div>

      {/* Floating accent dots */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute left-[15%] top-[20%] h-1.5 w-1.5 rounded-full bg-brand-400/60"
          animate={{ y: [-4, 4, -4], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[20%] top-[30%] h-2 w-2 rounded-full bg-accent-400/50"
          animate={{ y: [3, -5, 3], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-[25%] left-[25%] h-1 w-1 rounded-full bg-brand-300/70"
          animate={{ y: [-3, 5, -3], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-[30%] right-[15%] h-1.5 w-1.5 rounded-full bg-accent-300/60"
          animate={{ y: [2, -4, 2], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        />
      </div>

      <div className="relative flex flex-col items-center gap-5">
        {/* Icon container with glow */}
        <motion.div
          className="relative flex h-16 w-16 items-center justify-center"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand-400/20 to-accent-400/20 blur-md" />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-100 to-accent-100">
            <Icon className="h-7 w-7 text-brand-600" />
          </div>
          {/* Orbiting sparkle */}
          <motion.div
            className="absolute"
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            style={{ transformOrigin: "32px 32px" }}
          >
            <Sparkles className="h-3.5 w-3.5 text-accent-500" style={{ transform: "translate(28px, -6px)" }} />
          </motion.div>
        </motion.div>

        {/* Animated message */}
        <div className="h-6 text-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={messageIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="text-sm font-medium text-gray-600 dark:text-gray-400"
            >
              {messages[messageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress bar */}
        <div className="w-full max-w-[200px]">
          <div className="h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 via-accent-500 to-brand-500"
              style={{ backgroundSize: "200% 100%" }}
              animate={{
                backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                width: ["15%", "85%", "15%"],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>
        </div>

        {/* Context label */}
        {variant === "style" && styleName && (
          <div className="flex items-center gap-1.5 rounded-full bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700 dark:bg-accent-950/50 dark:text-accent-300">
            <Palette className="h-3 w-3" />
            {styleName}
          </div>
        )}

        {(variant === "generate" || variant === "img2img") && (
          <p className="text-xs text-gray-400 dark:text-gray-500">
            Generating 4 design options
          </p>
        )}
      </div>
    </div>
  );
}
