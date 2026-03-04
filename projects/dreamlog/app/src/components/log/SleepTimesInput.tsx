import { Moon, Sunrise, Clock } from "lucide-react";
import { motion } from "framer-motion";
import { TimePicker } from "@/components/ui/TimePicker";
import { getSleepDuration, formatDuration } from "@/lib/utils/dates";
import { cn } from "@/lib/utils/cn";

interface SleepTimesInputProps {
  bedtime: string;
  wakeTime: string;
  onBedtimeChange: (value: string) => void;
  onWakeTimeChange: (value: string) => void;
  className?: string;
}

function getDurationColor(minutes: number): string {
  if (minutes < 360) return "text-coral";
  if (minutes < 420) return "text-amber";
  if (minutes <= 540) return "text-teal";
  return "text-mint";
}

export function SleepTimesInput({
  bedtime,
  wakeTime,
  onBedtimeChange,
  onWakeTimeChange,
  className,
}: SleepTimesInputProps) {
  const duration = getSleepDuration(bedtime, wakeTime);
  const durationColor = getDurationColor(duration);

  return (
    <div className={cn("space-y-4", className)}>
      <div className="grid grid-cols-2 gap-3">
        {/* Bedtime */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <Moon className="size-4 text-lavender-light" />
            <span className="text-sm font-medium text-mist">Bedtime</span>
          </div>
          <TimePicker
            value={bedtime}
            onChange={onBedtimeChange}
          />
        </div>

        {/* Wake Time */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <Sunrise className="size-4 text-amber" />
            <span className="text-sm font-medium text-mist">Wake Time</span>
          </div>
          <TimePicker
            value={wakeTime}
            onChange={onWakeTimeChange}
          />
        </div>
      </div>

      {/* Calculated duration */}
      <motion.div
        key={duration}
        initial={{ opacity: 0.6, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.15 }}
        className="flex items-center justify-center gap-2 rounded-xl bg-dusk-light/50 py-2.5"
      >
        <Clock className={cn("size-4", durationColor)} />
        <span className="text-sm text-mist">Total sleep:</span>
        <span className={cn("text-sm font-bold", durationColor)}>
          {formatDuration(duration)}
        </span>
      </motion.div>
    </div>
  );
}
