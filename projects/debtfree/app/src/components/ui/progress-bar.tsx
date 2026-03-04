'use client';

import { clsx } from 'clsx';

interface ProgressBarProps {
  value: number; // 0-100
  color?: string;
  /** Use barStyle for dynamic colors (e.g. hex values from config) */
  barStyle?: React.CSSProperties;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  className?: string;
}

function ProgressBar({ value, color = 'bg-emerald-500', barStyle, size = 'md', showLabel = false, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={clsx('w-full', className)}>
      <div
        className={clsx('w-full rounded-full bg-gray-200', {
          'h-1.5': size === 'sm',
          'h-2.5': size === 'md',
          'h-4': size === 'lg',
        })}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={clsx('rounded-full transition-all duration-500 ease-out', color, {
            'h-1.5': size === 'sm',
            'h-2.5': size === 'md',
            'h-4': size === 'lg',
          })}
          style={{ width: `${clamped}%`, ...barStyle }}
        />
      </div>
      {showLabel && (
        <p className="mt-1 text-right text-xs text-gray-500">{Math.round(clamped)}%</p>
      )}
    </div>
  );
}

export { ProgressBar };
export type { ProgressBarProps };
