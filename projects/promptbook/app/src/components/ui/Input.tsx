import { cn } from '@/lib/utils';
import { forwardRef, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label className="text-sm font-medium text-pb-body">{label}</label>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full rounded-lg border border-pb-border bg-pb-surface px-3 py-2 text-sm text-pb-heading placeholder:text-pb-muted focus:border-pb-violet focus:outline-none transition-colors',
            error && 'border-pb-error',
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-pb-error">{error}</p>}
      </div>
    );
  },
);
Input.displayName = 'Input';
