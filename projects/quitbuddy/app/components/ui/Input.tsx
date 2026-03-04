import { cn } from '@/lib/utils';
import { type InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-semibold text-[#2D3142] tracking-wide"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'h-11 w-full rounded-xl border border-[#E8E4DE] bg-white px-4 text-[#2D3142]',
            'placeholder:text-[#7A7F88] text-base',
            'focus:outline-none focus:ring-2 focus:ring-[#4A7C59] focus:border-transparent',
            'transition-all duration-150',
            'disabled:opacity-50 disabled:cursor-not-allowed',
            error && 'border-[#E8766A] focus:ring-[#E8766A]',
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p className="text-xs text-[#7A7F88]">{hint}</p>
        )}
        {error && (
          <p className="text-xs text-[#E8766A]" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';
