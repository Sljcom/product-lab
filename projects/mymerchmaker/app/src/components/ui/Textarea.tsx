"use client";

import { forwardRef } from "react";
import clsx from "clsx";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, error, className, id, ...props }, ref) {
    const textareaId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    const errorId = error ? `${textareaId}-error` : undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={textareaId} className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errorId}
          className={clsx(
            "rounded-lg border px-3 py-2 text-sm text-gray-900 transition-all duration-150 placeholder:opacity-60 dark:bg-gray-800 dark:text-gray-100",
            error
              ? clsx(
                  "border-red-500",
                  "shadow-[inset_0_1px_2px_rgba(0,0,0,0.04),0_0_0_3px_rgba(239,68,68,0.12)]",
                  "focus:border-red-500 focus:outline-none focus:shadow-[inset_0_1px_2px_rgba(0,0,0,0.04),0_0_0_3px_rgba(239,68,68,0.18)]",
                )
              : clsx(
                  "border-gray-300 dark:border-gray-600",
                  "shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]",
                  "focus:border-brand-500 focus:outline-none focus:shadow-[inset_0_1px_2px_rgba(0,0,0,0.04),0_0_0_3px_rgba(37,99,235,0.12)]",
                ),
            className
          )}
          {...props}
        />
        {error && (
          <p id={errorId} role="alert" className="text-xs text-red-600 dark:text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);
