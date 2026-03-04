'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, leftIcon, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-heading font-semibold text-slate-dark">
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-haze">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={cn(
              'w-full rounded-input border bg-pearl text-slate-dark placeholder:text-haze',
              'text-body px-4 py-2.5 h-11',
              'transition-all duration-150',
              'focus:outline-none focus:bg-white focus:border-radar-blue focus:ring-2 focus:ring-radar-blue/20',
              error ? 'border-eviction-red focus:border-eviction-red focus:ring-eviction-red/20' : 'border-mist',
              leftIcon ? 'pl-10' : '',
              className
            )}
            {...props}
          />
        </div>
        {error && <p className="text-sm text-eviction-red">{error}</p>}
        {hint && !error && <p className="text-sm text-haze">{hint}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
