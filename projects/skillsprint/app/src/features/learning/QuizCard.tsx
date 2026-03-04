import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SprintCard } from "@/types/sprint";

interface QuizCardProps {
  card: SprintCard;
  onResult: (correct: boolean) => void;
}

export function QuizCard({ card, onResult }: QuizCardProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  const isCorrect = selectedIndex === card.quiz_answer;

  function handleSelect(index: number) {
    if (showResult) return;
    setSelectedIndex(index);
  }

  function handleSubmit() {
    if (selectedIndex === null) return;
    setShowResult(true);
  }

  function handleContinue() {
    const correct = selectedIndex === card.quiz_answer;
    setSelectedIndex(null);
    setShowResult(false);
    onResult(correct);
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <span className="mb-2 block text-xs font-medium text-primary-600">
          Quiz
        </span>
        <p className="text-lg font-medium text-gray-800">{card.front}</p>
      </div>

      <div className="flex flex-col gap-2">
        {card.quiz_options?.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            disabled={showResult}
            className={clsx(
              "flex items-center gap-3 rounded-xl border-2 p-4 text-left text-sm font-medium transition-colors",
              showResult
                ? index === card.quiz_answer
                  ? "border-green-500 bg-green-50 text-green-700"
                  : index === selectedIndex
                  ? "border-red-400 bg-red-50 text-red-700"
                  : "border-gray-200 text-gray-400"
                : selectedIndex === index
                ? "border-primary-500 bg-primary-50 text-primary-700"
                : "border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50"
            )}
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full border border-current text-xs">
              {String.fromCharCode(65 + index)}
            </span>
            <span className="flex-1">{option}</span>
            {showResult && index === card.quiz_answer ? (
              <CheckCircle className="size-5 text-green-500" />
            ) : null}
            {showResult &&
            index === selectedIndex &&
            index !== card.quiz_answer ? (
              <XCircle className="size-5 text-red-400" />
            ) : null}
          </button>
        ))}
      </div>

      {showResult ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col gap-3"
        >
          <div
            className={clsx(
              "rounded-xl p-4 text-sm",
              isCorrect
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            )}
          >
            <p className="font-semibold">
              {isCorrect ? "Correct!" : "Not quite."}
            </p>
            <p className="mt-1">{card.back}</p>
          </div>
          <Button onClick={handleContinue}>Continue</Button>
        </motion.div>
      ) : (
        <Button
          onClick={handleSubmit}
          disabled={selectedIndex === null}
        >
          Check Answer
        </Button>
      )}
    </div>
  );
}
