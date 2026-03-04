import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Input({ label, error, hint, id, className, leftIcon, rightIcon, ...props }: InputProps) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
  const errorId = error ? `${inputId}-error` : undefined;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={inputId} className="text-xs font-semibold text-ash uppercase tracking-wider font-sans">
          {label}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-fog pointer-events-none">
            {leftIcon}
          </div>
        )}
        <input
          id={inputId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={describedBy}
          className={cn(
            "w-full py-2.5 rounded-lg bg-slate border text-white text-sm font-sans placeholder:text-fog transition-colors",
            "focus:outline-none focus:border-cyan focus:ring-1 focus:ring-cyan",
            error ? "border-hot-red" : "border-dim hover:border-ash",
            leftIcon ? "pl-9 pr-4" : "px-4",
            rightIcon ? "pr-9" : "",
            className
          )}
          {...props}
        />
        {rightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-fog pointer-events-none">
            {rightIcon}
          </div>
        )}
      </div>
      {hint && !error && <p id={hintId} className="text-xs text-ash">{hint}</p>}
      {error && <p id={errorId} className="text-xs text-hot-red" role="alert">{error}</p>}
    </div>
  );
}
