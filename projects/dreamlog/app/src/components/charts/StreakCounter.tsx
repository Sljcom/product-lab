import { cn } from "@/lib/utils/cn";

interface StreakCounterProps {
  totalDays: number;
  recentDays: number;
}

const CIRCLE_RADIUS = 42;
const STROKE_WIDTH = 6;
const VIEW_SIZE = 2 * (CIRCLE_RADIUS + STROKE_WIDTH);
const CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;

export function StreakCounter({
  totalDays,
  recentDays,
}: StreakCounterProps) {
  const progress = recentDays > 0 ? Math.min(totalDays / recentDays, 1) : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const isFull = totalDays >= recentDays && recentDays > 0;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative">
        <svg
          width={VIEW_SIZE}
          height={VIEW_SIZE}
          viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
          className={cn(
            isFull && "animate-[streakPulse_2.5s_ease-in-out_infinite]"
          )}
        >
          {/* Track circle */}
          <circle
            cx={VIEW_SIZE / 2}
            cy={VIEW_SIZE / 2}
            r={CIRCLE_RADIUS}
            fill="none"
            stroke="#334155"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            opacity={0.5}
          />

          {/* Progress arc */}
          <circle
            cx={VIEW_SIZE / 2}
            cy={VIEW_SIZE / 2}
            r={CIRCLE_RADIUS}
            fill="none"
            stroke="url(#streakGradient)"
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            transform={`rotate(-90 ${VIEW_SIZE / 2} ${VIEW_SIZE / 2})`}
            className="transition-all duration-700 ease-out"
          />

          {/* Gradient definition */}
          <defs>
            <linearGradient
              id="streakGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#A78BFA" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className={cn(
              "text-2xl font-extrabold tabular-nums leading-none",
              isFull ? "text-lavender-light" : "text-moonlight"
            )}
          >
            {totalDays}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-mist">
            days
          </span>
        </div>
      </div>

      <p className="text-center text-xs text-mist">
        of last{" "}
        <span className="font-semibold text-moonlight">{recentDays}</span>{" "}
        days
      </p>

      {/* Keyframes injected as a style tag for the pulse animation */}
      <style>{`
        @keyframes streakPulse {
          0%, 100% {
            filter: drop-shadow(0 0 4px rgba(124, 58, 237, 0.25));
          }
          50% {
            filter: drop-shadow(0 0 12px rgba(124, 58, 237, 0.55));
          }
        }
      `}</style>
    </div>
  );
}
