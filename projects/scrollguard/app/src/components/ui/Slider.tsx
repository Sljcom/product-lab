import clsx from "clsx";

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  label?: string;
  valueLabel?: string;
  className?: string;
}

export function Slider({
  value,
  min,
  max,
  step = 5,
  onChange,
  label,
  valueLabel,
  className,
}: SliderProps) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {(label || valueLabel) && (
        <div className="flex items-center justify-between">
          {label && <span className="text-sm font-medium text-gray-700">{label}</span>}
          {valueLabel && (
            <span className="text-sm font-semibold text-gray-900">
              {valueLabel}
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
        className="h-2 w-full cursor-pointer appearance-none rounded-full bg-gray-200 accent-blue-600"
      />
    </div>
  );
}
