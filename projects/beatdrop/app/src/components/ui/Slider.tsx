import clsx from "clsx";

interface SliderProps {
  value: number;
  min: number;
  max: number;
  step?: number;
  label?: string;
  displayValue?: string;
  onChange: (value: number) => void;
  className?: string;
}

function Slider({
  value,
  min,
  max,
  step = 1,
  label,
  displayValue,
  onChange,
  className,
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      {(label || displayValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="text-text-muted">{label}</span>}
          {displayValue && (
            <span className="font-mono text-violet">{displayValue}</span>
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
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer bg-bg-elevated"
        style={{
          background: `linear-gradient(to right, #8B5CF6 0%, #8B5CF6 ${percentage}%, #1A1F30 ${percentage}%, #1A1F30 100%)`,
        }}
      />
    </div>
  );
}

export default Slider;
