import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import clsx from "clsx";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { label, error, helperText, rows = 4, maxLength, className, id, ...rest },
    ref
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const value = rest.value ?? rest.defaultValue ?? "";
    const currentLength = typeof value === "string" ? value.length : 0;

    return (
      <div className={clsx("flex flex-col gap-1.5", className)}>
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-surface-700"
          >
            {label}
            {rest.required && <span className="ml-0.5 text-red-500">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          maxLength={maxLength}
          className={clsx(
            "resize-y rounded-lg border px-3 py-2 text-sm transition-colors",
            "placeholder:text-surface-400",
            "focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20",
            error
              ? "border-red-400 focus:border-red-500 focus:ring-red-500/20"
              : "border-surface-300",
            rest.disabled && "cursor-not-allowed bg-surface-100 opacity-60"
          )}
          {...rest}
        />
        <div className="flex items-center justify-between">
          <div>
            {error && <p className="text-xs text-red-600">{error}</p>}
            {!error && helperText && (
              <p className="text-xs text-surface-500">{helperText}</p>
            )}
          </div>
          {maxLength != null && (
            <p className="text-xs text-surface-400">
              {currentLength}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);
