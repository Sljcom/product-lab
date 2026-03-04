import clsx from "clsx";

interface ProgressBarProps {
  value: number;
  max?: number;
  className?: string;
  showLabel?: boolean;
}

function ProgressBar({ value, max = 100, className, showLabel = false }: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={clsx("w-full", className)}>
      <div className="h-2 rounded-pill bg-mist overflow-hidden">
        <div
          className="h-full rounded-pill bg-forge-teal transition-all duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-xs text-slate text-right">{Math.round(percentage)}%</p>
      )}
    </div>
  );
}

export default ProgressBar;
