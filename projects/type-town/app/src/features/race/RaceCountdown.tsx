import { motion, AnimatePresence } from "framer-motion";

interface RaceCountdownProps {
  value: number | null;
}

function RaceCountdown({ value }: RaceCountdownProps) {
  return (
    <AnimatePresence mode="wait">
      {value !== null && (
        <motion.div
          key={value}
          initial={{ opacity: 0, scale: 2 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-bg/80 backdrop-blur-sm"
        >
          <div className="text-center">
            <motion.span
              className="font-heading text-8xl font-bold text-brand-accent"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 0.3 }}
            >
              {value === 0 ? "GO!" : value}
            </motion.span>
            {value > 0 && (
              <p className="mt-4 text-lg text-brand-text-secondary">
                Get ready...
              </p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default RaceCountdown;
