import { clsx } from 'clsx';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  label?: string;
  wpm?: number;
  className?: string;
  color?: string;
}

export function ProgressBar({
  progress,
  label,
  wpm,
  className,
  color = '#F5C842',
}: ProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className={clsx('flex items-center gap-3', className)}>
      {label && (
        <span className="text-sm font-sans text-cloud w-24 truncate shrink-0">
          {label}
        </span>
      )}
      <div className="flex-1 h-1.5 bg-mist rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${clampedProgress}%` }}
          transition={{ ease: 'linear', duration: 0.1 }}
        />
      </div>
      {wpm !== undefined && (
        <span className="text-xs font-heading font-semibold text-fog w-12 text-right shrink-0">
          {wpm} WPM
        </span>
      )}
    </div>
  );
}
