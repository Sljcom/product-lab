"use client";

import { clsx } from "clsx";
import { type InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export function Input({ label, error, hint, className, id, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label
          htmlFor={id}
          className="text-sm font-medium text-brand-charcoal font-sans"
        >
          {label}
        </label>
      )}
      <input
        id={id}
        className={clsx(
          "w-full rounded-xl border bg-white px-4 py-3 text-base font-sans text-brand-charcoal placeholder:text-stone-400 transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-brand-coral/50 focus:border-brand-coral",
          error
            ? "border-red-300 focus:ring-red-400/50 focus:border-red-400"
            : "border-stone-200 hover:border-stone-300",
          className
        )}
        {...props}
      />
      {hint && !error && (
        <p className="text-xs text-stone-500 font-sans">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-600 font-sans">{error}</p>
      )}
    </div>
  );
}
