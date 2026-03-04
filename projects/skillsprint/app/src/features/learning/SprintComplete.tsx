import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface SprintCompleteProps {
  sprintTitle: string;
  totalXP: number;
}

export function SprintComplete({ sprintTitle, totalXP }: SprintCompleteProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <motion.div
        initial={{ scale: 0, rotate: -30 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 0.8 }}
      >
        <div className="flex size-24 items-center justify-center rounded-full bg-accent-400/20">
          <Trophy className="size-14 text-accent-500" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900">Sprint Complete!</h1>
        <p className="mt-2 text-lg text-gray-500">
          You&apos;ve mastered &quot;{sprintTitle}&quot;
        </p>
        <p className="mt-1 text-sm text-accent-600 font-semibold">
          +{totalXP} XP earned from this sprint
        </p>
      </motion.div>

      <div className="flex w-full max-w-sm flex-col gap-3 mt-4">
        <Button onClick={() => navigate("/sprints")}>
          Browse More Sprints
          <ArrowRight className="ml-2 size-4" />
        </Button>
        <Button variant="secondary" onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
}
