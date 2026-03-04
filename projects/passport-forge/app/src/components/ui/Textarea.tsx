"use client";

import { forwardRef } from "react";
import clsx from "clsx";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const errorId = id ? `${id}-error` : undefined;
    const hintId = id ? `${id}-hint` : undefined;
    const describedBy = error && errorId
      ? errorId
      : hint && hintId
        ? hintId
        : undefined;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="block text-sm font-medium text-charcoal mb-1.5">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={clsx(
            "w-full rounded-button border bg-white px-3.5 py-2.5 text-base text-ink",
            "placeholder:text-slate",
            "transition-all duration-150 resize-y min-h-[100px]",
            "focus:outline-none focus:ring-[3px]",
            error
              ? "border-error focus:border-error focus:ring-error/20"
              : "border-cloud focus:border-forge-blue focus:ring-forge-teal/20",
            "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-mist",
            className,
          )}
          {...props}
        />
        {error && <p id={errorId} className="mt-1.5 text-sm text-error" role="alert">{error}</p>}
        {hint && !error && <p id={hintId} className="mt-1.5 text-sm text-slate">{hint}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export default Textarea;
