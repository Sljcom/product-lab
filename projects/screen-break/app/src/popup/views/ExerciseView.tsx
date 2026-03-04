import { useState } from "react";
import { Dumbbell, Check, RefreshCw } from "lucide-react";
import { FREE_EXERCISES } from "../../shared/constants.ts";
import { recordBreakTaken } from "../../shared/storage-api.ts";

function ExerciseView() {
  const [currentIndex, setCurrentIndex] = useState(
    Math.floor(Math.random() * FREE_EXERCISES.length)
  );
  const [completed, setCompleted] = useState(false);

  const exercise = FREE_EXERCISES[currentIndex];
  if (!exercise) return null;

  async function handleComplete() {
    await recordBreakTaken();
    setCompleted(true);
    setTimeout(() => setCompleted(false), 2000);
  }

  function nextExercise() {
    let next = currentIndex;
    while (next === currentIndex && FREE_EXERCISES.length > 1) {
      next = Math.floor(Math.random() * FREE_EXERCISES.length);
    }
    setCurrentIndex(next);
    setCompleted(false);
  }

  return (
    <div className="flex flex-col items-center px-4 py-6">
      <Dumbbell className="mb-3 h-5 w-5 text-secondary" />
      <h2 className="mb-1 font-heading text-sm font-semibold text-text">
        Take a Break
      </h2>
      <p className="mb-6 text-xs text-text-secondary">
        Quick exercises to refresh your body
      </p>

      {/* Exercise card */}
      <div className="w-full rounded-xl border border-border bg-surface p-4">
        {/* Exercise figure illustration */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
          <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
            {/* Stick figure */}
            <circle
              cx="24"
              cy="10"
              r="5"
              stroke="var(--color-secondary)"
              strokeWidth="2"
            />
            <line
              x1="24"
              y1="15"
              x2="24"
              y2="30"
              stroke="var(--color-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="20"
              x2="16"
              y2="26"
              stroke="var(--color-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="20"
              x2="32"
              y2="26"
              stroke="var(--color-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="30"
              x2="18"
              y2="40"
              stroke="var(--color-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <line
              x1="24"
              y1="30"
              x2="30"
              y2="40"
              stroke="var(--color-secondary)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Motion lines */}
            <path
              d="M10 12 L6 10 M10 20 L5 20 M10 28 L6 30"
              stroke="var(--color-secondary)"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.4"
            />
          </svg>
        </div>

        <h3 className="mb-1 text-center font-heading text-base font-semibold text-text">
          {exercise.title}
        </h3>
        <p className="mb-3 text-center text-xs leading-relaxed text-text-secondary">
          {exercise.instruction}
        </p>
        <p className="text-center text-[10px] text-text-muted">
          ~{exercise.durationSeconds} seconds
        </p>
      </div>

      {/* Actions */}
      <div className="mt-4 flex w-full gap-2">
        <button
          onClick={nextExercise}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-border py-2 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-hover"
        >
          <RefreshCw className="h-3 w-3" />
          Different exercise
        </button>
        <button
          onClick={handleComplete}
          disabled={completed}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-primary py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-60"
        >
          {completed ? (
            <>
              <Check className="h-3 w-3" />
              Done!
            </>
          ) : (
            "I did it!"
          )}
        </button>
      </div>
    </div>
  );
}

export default ExerciseView;
