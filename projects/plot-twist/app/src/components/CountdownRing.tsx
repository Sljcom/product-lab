import clsx from "clsx";

interface CountdownRingProps {
  seconds: number;
  total: number;
  size?: number;
  className?: string;
}

function CountdownRing({ seconds, total, size = 64, className }: CountdownRingProps) {
  const radius = (size - 6) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = seconds / total;
  const offset = circumference * (1 - progress);
  const isUrgent = seconds <= 5;

  return (
    <div className={clsx("relative inline-flex items-center justify-center", className)}>
      <svg width={size} height={size} className="-rotate-90">
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#2D2A40"
          strokeWidth="4"
        />
        {/* Progress ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isUrgent ? "#EF4444" : "#F97316"}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-linear"
        />
      </svg>
      <span
        className={clsx(
          "absolute font-mono font-bold",
          isUrgent ? "text-red-500" : "text-orange-500",
          size >= 64 ? "text-lg" : "text-sm",
        )}
      >
        {seconds}
      </span>
    </div>
  );
}

export default CountdownRing;
