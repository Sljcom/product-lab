"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";

interface ThankYouViewProps {
  creatorName: string;
  creatorSlug: string;
  amount: number;
  isRecurring?: boolean;
}

export default function ThankYouView({
  creatorName,
  creatorSlug,
  amount,
  isRecurring = false,
}: ThankYouViewProps) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;

    const defaults = {
      origin: { y: 0.7 },
      colors: ["#4F46E5", "#6366F1", "#F59E0B", "#FBBF24", "#10B981"],
    };

    confetti({ ...defaults, particleCount: 50, spread: 26, startVelocity: 55 });
    confetti({ ...defaults, particleCount: 40, spread: 60 });
    setTimeout(() => {
      confetti({ ...defaults, particleCount: 70, spread: 100, decay: 0.91, scalar: 0.8 });
    }, 200);
  }, []);

  return (
    <div className="text-center py-8 px-4">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50"
      >
        <Heart className="h-8 w-8 text-indigo-600" fill="currentColor" />
      </motion.div>

      <motion.h2
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="font-display text-3xl font-bold text-slate-900 mb-2"
      >
        Thank you!
      </motion.h2>

      <motion.p
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-slate-600 mb-1"
      >
        Your{" "}
        {isRecurring
          ? `monthly support of $${amount}/mo to ${creatorName}`
          : `$${amount} tip to ${creatorName}`}{" "}
        has been received.
      </motion.p>

      <motion.p
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-sm text-slate-400 mb-8"
      >
        A confirmation email is on its way to your inbox.
      </motion.p>

      <motion.div
        initial={{ y: 16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Link
          href={`/${creatorSlug}`}
          className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {creatorName}&apos;s page
        </Link>
      </motion.div>
    </div>
  );
}
