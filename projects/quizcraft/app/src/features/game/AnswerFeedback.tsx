import clsx from "clsx";

interface AnswerFeedbackProps {
  isCorrect: boolean;
  pointsAwarded: number;
  streak: number;
}

function AnswerFeedback({ isCorrect, pointsAwarded, streak }: AnswerFeedbackProps) {
  return (
    <div className="flex flex-col items-center gap-2 py-4">
      <div
        className={clsx(
          "flex h-20 w-20 items-center justify-center rounded-full text-4xl",
          isCorrect ? "bg-green-100" : "bg-red-100"
        )}
      >
        {isCorrect ? "✓" : "✗"}
      </div>
      <p
        className={clsx(
          "text-2xl font-bold",
          isCorrect ? "text-green-600" : "text-red-500"
        )}
      >
        {isCorrect ? "Correct!" : "Wrong!"}
      </p>
      {isCorrect && (
        <p className="text-lg font-semibold text-violet-600">
          +{pointsAwarded} points
        </p>
      )}
      {streak >= 3 && (
        <p className="text-sm font-medium text-yellow-600">
          🔥 {streak} streak!
        </p>
      )}
    </div>
  );
}

export default AnswerFeedback;
