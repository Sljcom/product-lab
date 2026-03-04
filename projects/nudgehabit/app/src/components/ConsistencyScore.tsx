import clsx from "clsx";

interface ConsistencyScoreProps {
  score: number;
  size?: "sm" | "md" | "lg";
  label?: string;
}

function ConsistencyScore({ score, size = "md", label }: ConsistencyScoreProps) {
  const radius = size === "lg" ? 54 : size === "md" ? 40 : 28;
  const strokeWidth = size === "lg" ? 8 : size === "md" ? 6 : 4;
  const circumference = 2 * Math.PI * radius;
  const progress = (score / 100) * circumference;
  const svgSize = (radius + strokeWidth) * 2;

  function getColor() {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-emerald-500";
    if (score >= 40) return "text-yellow-500";
    if (score >= 20) return "text-orange-500";
    return "text-gray-400";
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative" style={{ width: svgSize, height: svgSize }}>
        <svg
          width={svgSize}
          height={svgSize}
          className="-rotate-90"
        >
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx={radius + strokeWidth}
            cy={radius + strokeWidth}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference - progress}
            strokeLinecap="round"
            className={clsx("transition-all duration-700 ease-out", getColor())}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={clsx(
              "font-bold text-gray-900 dark:text-white",
              {
                "text-2xl": size === "lg",
                "text-lg": size === "md",
                "text-sm": size === "sm",
              },
            )}
          >
            {score}%
          </span>
        </div>
      </div>
      {label && (
        <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{label}</span>
      )}
    </div>
  );
}

export default ConsistencyScore;
