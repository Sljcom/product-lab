import clsx from "clsx";
import ProgressBar from "@/components/ui/ProgressBar";
import type { Question } from "@/types/database";

interface QuestionDisplayProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  timeRemaining: number;
  timeLimit: number;
  selectedAnswer: number | null;
  answerSubmitted: boolean;
  showCorrectAnswer: boolean;
  onSelectAnswer: (index: number) => void;
}

const OPTION_COLORS = [
  { bg: "bg-red-500", hover: "hover:bg-red-600", text: "text-white" },
  { bg: "bg-blue-500", hover: "hover:bg-blue-600", text: "text-white" },
  { bg: "bg-yellow-500", hover: "hover:bg-yellow-600", text: "text-white" },
  { bg: "bg-green-500", hover: "hover:bg-green-600", text: "text-white" },
] as const;

function QuestionDisplay({
  question,
  questionIndex,
  totalQuestions,
  timeRemaining,
  timeLimit,
  selectedAnswer,
  answerSubmitted,
  showCorrectAnswer,
  onSelectAnswer,
}: QuestionDisplayProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-400">
          Question {questionIndex + 1} of {totalQuestions}
        </span>
        <span
          className={clsx(
            "text-2xl font-bold",
            timeRemaining <= 5 ? "text-red-500" : "text-gray-700"
          )}
        >
          {timeRemaining}s
        </span>
      </div>

      <ProgressBar
        value={timeRemaining}
        max={timeLimit}
        color={timeRemaining <= 5 ? "red" : "violet"}
        size="sm"
      />

      <h2 className="text-center text-2xl font-bold text-gray-900">
        {question.question_text}
      </h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {question.options.map((option, i) => {
          const colors = OPTION_COLORS[i]!;
          const isSelected = selectedAnswer === i;
          const isCorrect = i === question.correct_index;
          const showResult = answerSubmitted && showCorrectAnswer;

          return (
            <button
              key={i}
              onClick={() => onSelectAnswer(i)}
              disabled={answerSubmitted}
              className={clsx(
                "rounded-xl p-4 text-left text-lg font-semibold transition-all",
                "min-h-[80px] flex items-center",
                showResult && isCorrect && "ring-4 ring-green-400 bg-green-500 text-white",
                showResult && isSelected && !isCorrect && "ring-4 ring-red-400 opacity-60",
                !showResult && isSelected && "ring-4 ring-white scale-[1.02]",
                !showResult && !isSelected && !answerSubmitted && `${colors.bg} ${colors.hover} ${colors.text}`,
                !showResult && (isSelected || answerSubmitted) && `${colors.bg} ${colors.text}`,
                answerSubmitted && !isSelected && !showResult && "opacity-60"
              )}
            >
              <span className="mr-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20 text-sm font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuestionDisplay;
