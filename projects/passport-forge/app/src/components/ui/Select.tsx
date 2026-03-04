"use client";

import { forwardRef } from "react";
import clsx from "clsx";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, options, placeholder, id, ...props }, ref) => {
    const errorId = id ? `${id}-error` : undefined;

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={id} className="block text-sm font-medium text-charcoal mb-1.5">
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={id}
            aria-invalid={error ? true : undefined}
            aria-describedby={error && errorId ? errorId : undefined}
            className={clsx(
              "w-full appearance-none rounded-button border bg-white px-3.5 py-2.5 pr-10 text-base text-ink",
              "transition-all duration-150",
              "focus:outline-none focus:ring-[3px]",
              error
                ? "border-error focus:border-error focus:ring-error/20"
                : "border-cloud focus:border-forge-blue focus:ring-forge-teal/20",
              "disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-mist",
              className,
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate" />
        </div>
        {error && <p id={errorId} className="mt-1.5 text-sm text-error" role="alert">{error}</p>}
      </div>
    );
  },
);

Select.displayName = "Select";

export default Select;
