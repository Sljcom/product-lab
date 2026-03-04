import { cn } from "@/lib/utils/cn";

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  colorFn?: (value: number) => string;
  onChange: (value: number) => void;
  className?: string;
}

export function Slider({
  value,
  min,
  max,
  step = 1,
  label,
  showValue = true,
  colorFn,
  onChange,
  className,
}: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100;
  const fillColor = colorFn ? colorFn(value) : "var(--color-lavender)";

  return (
    <div className={cn("space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between">
          {label && (
            <span className="text-sm font-medium text-mist">{label}</span>
          )}
          {showValue && (
            <span
              className="text-sm font-bold"
              style={{ color: fillColor }}
            >
              {value}
            </span>
          )}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
        style={{
          background: `linear-gradient(to right, ${fillColor} 0%, ${fillColor} ${percent}%, var(--color-dusk-light) ${percent}%, var(--color-dusk-light) 100%)`,
          borderRadius: "4px",
        }}
      />
    </div>
  );
}
