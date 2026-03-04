import { Moon, CloudMoon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/Slider";
import { cn } from "@/lib/utils/cn";

interface SleepQualityInputProps {
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

interface QualityLevel {
  label: string;
  icon: typeof Moon;
  colorClass: string;
  cssColor: string;
}

function getQualityLevel(value: number): QualityLevel {
  if (value <= 2) {
    return {
      label: "Terrible",
      icon: Moon,
      colorClass: "text-coral",
      cssColor: "var(--color-coral)",
    };
  }
  if (value <= 4) {
    return {
      label: "Poor",
      icon: Moon,
      colorClass: "text-coral",
      cssColor: "var(--color-amber)",
    };
  }
  if (value <= 6) {
    return {
      label: "Fair",
      icon: CloudMoon,
      colorClass: "text-amber",
      cssColor: "var(--color-amber)",
    };
  }
  if (value <= 8) {
    return {
      label: "Good",
      icon: CloudMoon,
      colorClass: "text-teal",
      cssColor: "var(--color-teal)",
    };
  }
  return {
    label: "Amazing",
    icon: Sun,
    colorClass: "text-mint",
    cssColor: "var(--color-mint)",
  };
}

function getSliderColor(value: number): string {
  if (value <= 2) return "var(--color-coral)";
  if (value <= 4) return "var(--color-amber)";
  if (value <= 6) return "var(--color-amber)";
  if (value <= 8) return "var(--color-teal)";
  return "var(--color-mint)";
}

export function SleepQualityInput({
  value,
  onChange,
  className,
}: SleepQualityInputProps) {
  const level = getQualityLevel(value);
  const Icon = level.icon;

  return (
    <div className={cn("space-y-5", className)}>
      {/* Quality indicator */}
      <div className="flex flex-col items-center gap-3">
        <AnimatePresence mode="wait">
          <motion.div
            key={level.label}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn(
              "flex size-16 items-center justify-center rounded-2xl",
              value <= 4 && "bg-coral/10",
              value >= 5 && value <= 6 && "bg-amber/10",
              value >= 7 && value <= 8 && "bg-teal/10",
              value >= 9 && "bg-mint/10"
            )}
          >
            <Icon className={cn("size-8", level.colorClass)} />
          </motion.div>
        </AnimatePresence>

        <div className="text-center">
          <motion.span
            key={value}
            initial={{ y: -4, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn("block text-3xl font-bold tabular-nums", level.colorClass)}
          >
            {value}
          </motion.span>
          <AnimatePresence mode="wait">
            <motion.span
              key={level.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={cn("text-sm font-semibold", level.colorClass)}
            >
              {level.label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Slider centerpiece */}
      <Slider
        value={value}
        min={1}
        max={10}
        step={1}
        showValue={false}
        colorFn={getSliderColor}
        onChange={onChange}
      />

      {/* Scale labels */}
      <div className="flex justify-between px-1 text-xs text-mist/50">
        <span>Terrible</span>
        <span>Fair</span>
        <span>Amazing</span>
      </div>
    </div>
  );
}
