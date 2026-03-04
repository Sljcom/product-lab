import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface CounterProps {
  value: number;
  min: number;
  max: number;
  unit?: string;
  onChange: (value: number) => void;
  className?: string;
}

export function Counter({
  value,
  min,
  max,
  unit,
  onChange,
  className,
}: CounterProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="flex size-9 items-center justify-center rounded-full bg-dusk-light text-mist transition-colors hover:bg-lavender/20 hover:text-lavender disabled:pointer-events-none disabled:opacity-30"
      >
        <Minus className="size-4" />
      </button>
      <div className="min-w-[3rem] text-center">
        <span className="text-xl font-bold text-moonlight">{value}</span>
        {unit && (
          <span className="ml-1 text-xs text-mist">{unit}</span>
        )}
      </div>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="flex size-9 items-center justify-center rounded-full bg-dusk-light text-mist transition-colors hover:bg-lavender/20 hover:text-lavender disabled:pointer-events-none disabled:opacity-30"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
