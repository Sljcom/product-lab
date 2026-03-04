import { cn } from "@/lib/utils/cn";

interface TimePickerProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

export function TimePicker({
  value,
  onChange,
  label,
  className,
}: TimePickerProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label className="text-sm font-medium text-mist">{label}</label>
      )}
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ colorScheme: "dark" }}
        className="w-full rounded-xl border border-dusk-light bg-dusk-light px-4 py-2.5 text-base font-semibold text-moonlight transition-colors focus:border-lavender focus:outline-none focus:ring-1 focus:ring-lavender"
      />
    </div>
  );
}
