import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Zap, Award } from "lucide-react";
import { useAppStore } from "@/stores/appStore";
import { Button } from "@/components/ui/Button";

export function Celebrations() {
  const { showCelebration, celebrationType, celebrationMessage, hideCelebration } =
    useAppStore();

  useEffect(() => {
    if (showCelebration) {
      const timer = setTimeout(hideCelebration, 5000);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [showCelebration, hideCelebration]);

  const icons = {
    level_up: <Zap className="size-12 fill-accent-500 text-accent-500" />,
    badge: <Award className="size-12 text-primary-600" />,
    sprint_complete: <Trophy className="size-12 text-accent-500" />,
  };

  const titles = {
    level_up: "Level Up!",
    badge: "Badge Earned!",
    sprint_complete: "Sprint Complete!",
  };

  return (
    <AnimatePresence>
      {showCelebration && celebrationType ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={hideCelebration}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="mx-4 flex w-full max-w-xs flex-col items-center gap-4 rounded-2xl bg-white p-8 text-center shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ rotate: -20 }}
              animate={{ rotate: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {icons[celebrationType]}
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900">
              {titles[celebrationType]}
            </h2>
            <p className="text-gray-600">{celebrationMessage}</p>
            <Button onClick={hideCelebration} size="sm">
              Awesome!
            </Button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
