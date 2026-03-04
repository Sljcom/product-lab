"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils/cn";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label
            htmlFor={id}
            className="text-sm font-medium text-text-secondary"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "flex h-10 w-full rounded-lg border border-surface-border bg-surface-card px-3 text-sm text-text-primary placeholder:text-text-muted",
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-radar-600 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-bg",
            "disabled:pointer-events-none disabled:opacity-50",
            error && "border-severity-critical focus-visible:ring-severity-critical",
            className,
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-severity-critical">{error}</p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export default Input;
