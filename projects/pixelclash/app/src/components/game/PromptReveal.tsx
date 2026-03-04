import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PromptRevealProps {
  prompt: string;
  onRevealComplete: () => void;
}

export function PromptReveal({ prompt, onRevealComplete }: PromptRevealProps) {
  const [countdown, setCountdown] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          setTimeout(onRevealComplete, 500);
          return 0;
        }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [onRevealComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-8 p-8">
      <motion.p
        className="text-ash font-sans text-sm uppercase tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Your prompt is...
      </motion.p>

      <motion.div
        className="text-center"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
      >
        <p className="font-pixel text-2xl sm:text-4xl text-white leading-relaxed">
          {prompt.toUpperCase()}
        </p>
      </motion.div>

      {countdown > 0 && (
        <motion.div
          key={countdown}
          className="font-pixel text-6xl text-cyan"
          initial={{ scale: 1.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {countdown}
        </motion.div>
      )}

      <p className="text-fog text-sm font-sans text-center">
        Draw this as best you can in 60 seconds!
      </p>
    </div>
  );
}
