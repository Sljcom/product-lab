import { forwardRef, useId } from "react";
import clsx from "clsx";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, error, helperText, className, id: propId, ...props }, ref) {
    const generatedId = useId();
    const id = propId ?? generatedId;
    const errorId = error ? `${id}-error` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={id} className="text-sm font-medium text-ash">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error}
          aria-describedby={errorId}
          className={clsx(
            "rounded-input border bg-surface px-3.5 py-2.5 text-sm text-ivory placeholder:text-graphite",
            "transition-colors duration-200",
            "focus:outline-none focus:ring-2 focus:ring-amber/50 focus:border-amber",
            error ? "border-rose" : "border-border hover:border-ash/30",
            className,
          )}
          {...props}
        />
        {error && (
          <p id={errorId} className="text-xs text-rose">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-xs text-graphite">{helperText}</p>
        )}
      </div>
    );
  },
);
