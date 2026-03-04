import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import Card from "@/components/Card";
import { useGameStore } from "@/store/gameStore";

interface TwistRevealProps {
  onRevealComplete: () => void;
}

function TwistReveal({ onRevealComplete }: TwistRevealProps) {
  const currentRoundData = useGameStore((s) => s.currentRoundData);
  const revealIndex = useGameStore((s) => s.revealIndex);
  const setRevealIndex = useGameStore((s) => s.setRevealIndex);
  const isHost = useGameStore((s) => s.isHost);
  const round = currentRoundData();
  const submissions = round?.submissions ?? [];

  useEffect(() => {
    if (!isHost()) return;
    if (revealIndex < 0) {
      const timer = setTimeout(() => setRevealIndex(0), 1000);
      return () => clearTimeout(timer);
    }
    if (revealIndex < submissions.length - 1) {
      const timer = setTimeout(() => setRevealIndex(revealIndex + 1), 2500);
      return () => clearTimeout(timer);
    }
    if (revealIndex === submissions.length - 1) {
      const timer = setTimeout(onRevealComplete, 2000);
      return () => clearTimeout(timer);
    }
    return;
  }, [revealIndex, submissions.length, isHost, setRevealIndex, onRevealComplete]);

  return (
    <div className="mx-auto max-w-lg px-4 py-6 space-y-4">
      {/* Prompt reference */}
      <Card className="p-4">
        <p className="text-xs text-violet-400 font-medium mb-1 uppercase tracking-wider">
          Story Setup
        </p>
        <p className="text-sm text-lavender leading-relaxed">{round?.prompt.text}</p>
      </Card>

      <div className="flex items-center gap-2 justify-center my-4">
        <Sparkles className="size-5 text-pink-500" />
        <h2 className="font-heading text-xl font-bold text-pink-500">The Plot Twists</h2>
        <Sparkles className="size-5 text-pink-500" />
      </div>

      {/* Revealed twists */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {submissions.slice(0, revealIndex + 1).map((sub, i) => (
            <motion.div
              key={sub.playerId}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 200 }}
            >
              <Card glow="violet" className="p-5">
                <p className="text-xs text-lavender mb-2">Twist #{i + 1}</p>
                <p className="text-lg leading-relaxed">{sub.text}</p>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {revealIndex < submissions.length - 1 && (
        <p className="text-center text-lavender text-sm animate-pulse mt-4">
          Revealing twists...
        </p>
      )}
    </div>
  );
}

export default TwistReveal;
