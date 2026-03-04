import { clsx } from 'clsx';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className, id, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-heading font-medium text-fog uppercase tracking-wider"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={clsx(
          'w-full bg-slate border rounded-btn px-4 py-3 text-cloud text-sm font-sans placeholder:text-fog/50 transition-colors',
          error
            ? 'border-ember focus:border-ember focus:outline-none'
            : 'border-mist focus:border-race-gold focus:outline-none',
          className,
        )}
        {...props}
      />
      {error && (
        <p className="text-xs text-ember font-sans">{error}</p>
      )}
    </div>
  );
}
