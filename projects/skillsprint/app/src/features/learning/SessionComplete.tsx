import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Flame, Zap, Target, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface SessionCompleteProps {
  xpEarned: number;
  cardsReviewed: number;
  quizCorrect: number;
  quizIncorrect: number;
  newStreak: number;
  sprintTitle: string;
}

export function SessionComplete({
  xpEarned,
  cardsReviewed,
  quizCorrect,
  quizIncorrect,
  newStreak,
  sprintTitle,
}: SessionCompleteProps) {
  const navigate = useNavigate();
  const totalQuiz = quizCorrect + quizIncorrect;
  const accuracy = totalQuiz > 0 ? Math.round((quizCorrect / totalQuiz) * 100) : 100;

  return (
    <div className="flex flex-col items-center gap-6 py-8">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", duration: 0.6 }}
      >
        <div className="flex size-20 items-center justify-center rounded-full bg-accent-400/20">
          <Zap className="size-10 fill-accent-500 text-accent-500" />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <h1 className="text-2xl font-bold text-gray-900">Session Complete!</h1>
        <p className="text-gray-500">{sprintTitle}</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-sm"
      >
        <Card>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-accent-400/20">
                <Zap className="size-5 fill-accent-500 text-accent-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">+{xpEarned}</p>
                <p className="text-xs text-gray-500">XP Earned</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-orange-100">
                <Flame className="size-5 text-orange-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{newStreak}</p>
                <p className="text-xs text-gray-500">Day Streak</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-blue-100">
                <Target className="size-5 text-blue-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">{accuracy}%</p>
                <p className="text-xs text-gray-500">Quiz Accuracy</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-full bg-green-100">
                <Zap className="size-5 text-green-500" />
              </div>
              <div>
                <p className="text-lg font-bold text-gray-900">
                  {cardsReviewed}
                </p>
                <p className="text-xs text-gray-500">Cards</p>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <p className="text-sm text-gray-400">
        Come back tomorrow for your next session!
      </p>

      <Button onClick={() => navigate("/dashboard")} className="w-full max-w-sm">
        Back to Dashboard
        <ArrowRight className="ml-2 size-4" />
      </Button>
    </div>
  );
}
