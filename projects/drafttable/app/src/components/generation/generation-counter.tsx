import clsx from "clsx";
import { Zap } from "lucide-react";
import { useAppStore } from "@/stores/app-store";

interface GenerationCounterProps {
  className?: string;
}

export function GenerationCounter({ className }: GenerationCounterProps) {
  const { generationCount } = useAppStore();
  const { used, max } = generationCount;
  const percentage = max > 0 ? Math.min((used / max) * 100, 100) : 0;
  const isNearLimit = used >= max - 1 && used < max;
  const isAtLimit = used >= max;

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-sm font-medium text-surface-700">
          <Zap
            className={clsx(
              "size-4",
              isAtLimit
                ? "text-red-500"
                : isNearLimit
                  ? "text-amber-500"
                  : "text-brand-500"
            )}
          />
          <span>
            {used} / {max} generations today
          </span>
        </div>
        {isAtLimit && (
          <a
            href="/settings"
            className="text-xs font-medium text-brand-600 hover:text-brand-700 transition-colors"
          >
            Upgrade for unlimited
          </a>
        )}
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-surface-100">
        <div
          className={clsx(
            "h-full rounded-full transition-all duration-300",
            isAtLimit
              ? "bg-red-500"
              : isNearLimit
                ? "bg-amber-500"
                : "bg-brand-500"
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
