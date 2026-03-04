import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SprintCard } from "@/types/sprint";

interface LearningCardProps {
  card: SprintCard;
  onResult: (quality: "got_it" | "need_practice") => void;
}

export function LearningCard({ card, onResult }: LearningCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex flex-col items-center gap-6">
      <div
        className="relative w-full cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setIsFlipped(!isFlipped);
        }}
        role="button"
        tabIndex={0}
        aria-label={isFlipped ? "Show question" : "Show answer"}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isFlipped ? "back" : "front"}
            initial={{ opacity: 0, rotateY: 90 }}
            animate={{ opacity: 1, rotateY: 0 }}
            exit={{ opacity: 0, rotateY: -90 }}
            transition={{ duration: 0.3 }}
            className="min-h-[200px] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-medium text-gray-400">
                {isFlipped ? "Answer" : "Question"}
              </span>
              <RotateCcw className="size-4 text-gray-300" />
            </div>
            <p className="text-lg text-gray-800 whitespace-pre-line">
              {isFlipped ? card.back : card.front}
            </p>
            {card.image_url && !isFlipped ? (
              <img
                src={card.image_url}
                alt=""
                className="mt-4 max-h-40 rounded-lg object-contain"
              />
            ) : null}
          </motion.div>
        </AnimatePresence>
      </div>

      {!isFlipped ? (
        <p className="text-sm text-gray-400">Tap to reveal the answer</p>
      ) : (
        <div className="flex w-full gap-3">
          <Button
            variant="secondary"
            className="flex-1"
            onClick={() => {
              setIsFlipped(false);
              onResult("need_practice");
            }}
          >
            Need Practice
          </Button>
          <Button
            className="flex-1"
            onClick={() => {
              setIsFlipped(false);
              onResult("got_it");
            }}
          >
            Got It!
          </Button>
        </div>
      )}
    </div>
  );
}
