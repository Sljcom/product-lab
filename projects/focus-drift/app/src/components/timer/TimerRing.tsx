import clsx from "clsx";

interface TimerRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  isBreak?: boolean;
  children: React.ReactNode;
}

function TimerRing({ progress, size = 180, strokeWidth = 6, isBreak = false, children }: TimerRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-border dark:text-[#2E2E36]"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className={clsx(
            "transition-all duration-1000 ease-linear",
            isBreak ? "stroke-secondary dark:stroke-[#F0C75E]" : "stroke-primary dark:stroke-[#2DD4A8]"
          )}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{children}</div>
    </div>
  );
}

export default TimerRing;
