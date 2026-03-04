import type { LucideIcon } from "lucide-react";
import {
  Coffee,
  Dumbbell,
  Wine,
  Monitor,
  Brain,
  UtensilsCrossed,
  Circle,
  Pill,
  Moon,
  BookOpen,
  Music,
  Heart,
  Droplets,
  Cigarette,
  Smartphone,
} from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import { Counter } from "@/components/ui/Counter";
import { Slider } from "@/components/ui/Slider";
import { TimePicker } from "@/components/ui/TimePicker";
import { cn } from "@/lib/utils/cn";
import type { Habit } from "@/types/habit";

interface HabitCardProps {
  habit: Habit;
  value: number | boolean | undefined;
  onChange: (value: number | boolean) => void;
  className?: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Coffee,
  Dumbbell,
  Wine,
  Monitor,
  Brain,
  UtensilsCrossed,
  Pill,
  Moon,
  BookOpen,
  Music,
  Heart,
  Droplets,
  Cigarette,
  Smartphone,
};

function resolveIcon(name: string): LucideIcon {
  return ICON_MAP[name] ?? Circle;
}

export function HabitCard({
  habit,
  value,
  onChange,
  className,
}: HabitCardProps) {
  const Icon = resolveIcon(habit.icon);

  const resolvedValue = value ?? (habit.type === "toggle" ? false : habit.min ?? 0);

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-2xl bg-dusk p-4",
        className
      )}
    >
      {/* Header: icon + name */}
      <div className="flex items-center gap-2">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-lavender/10">
          <Icon className="size-4 text-lavender-light" />
        </div>
        <span className="truncate text-sm font-semibold text-moonlight">
          {habit.name}
        </span>
      </div>

      {/* Input based on habit type */}
      {habit.type === "toggle" && (
        <Toggle
          checked={typeof resolvedValue === "boolean" ? resolvedValue : resolvedValue > 0}
          onChange={(checked) => onChange(checked)}
          label={resolvedValue ? "Yes" : "No"}
        />
      )}

      {habit.type === "counter" && (
        <Counter
          value={typeof resolvedValue === "number" ? resolvedValue : 0}
          min={habit.min ?? 0}
          max={habit.max ?? 10}
          unit={habit.unit}
          onChange={(v) => onChange(v)}
        />
      )}

      {habit.type === "slider" && (
        <Slider
          value={typeof resolvedValue === "number" ? resolvedValue : habit.min ?? 0}
          min={habit.min ?? 0}
          max={habit.max ?? 10}
          onChange={(v) => onChange(v)}
        />
      )}

      {habit.type === "time" && (
        <TimePicker
          value={
            typeof resolvedValue === "number"
              ? `${String(Math.floor(resolvedValue / 60)).padStart(2, "0")}:${String(resolvedValue % 60).padStart(2, "0")}`
              : "00:00"
          }
          onChange={(timeStr) => {
            const [h, m] = timeStr.split(":").map(Number);
            onChange((h ?? 0) * 60 + (m ?? 0));
          }}
        />
      )}
    </div>
  );
}
