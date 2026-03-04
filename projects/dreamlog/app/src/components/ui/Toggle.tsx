import { Check } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  className?: string;
}

export function Toggle({ checked, onChange, label, className }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        "inline-flex items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200",
        checked
          ? "bg-lavender/15 text-lavender-light ring-1 ring-lavender/30"
          : "bg-dusk-light text-mist hover:text-moonlight",
        className
      )}
    >
      <span
        className={cn(
          "flex size-5 shrink-0 items-center justify-center rounded-md transition-all duration-200",
          checked
            ? "bg-lavender text-white"
            : "border border-mist/40 bg-dusk"
        )}
      >
        {checked && <Check className="size-3.5" strokeWidth={3} />}
      </span>
      <span>{label}</span>
    </button>
  );
}
