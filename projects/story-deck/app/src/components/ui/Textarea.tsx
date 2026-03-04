import clsx from "clsx";
import { forwardRef } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  showCount?: boolean;
  maxLength?: number;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, showCount, maxLength, className, value, ...props }, ref) => {
    const charCount = typeof value === "string" ? value.length : 0;

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-sepia font-sans">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          value={value}
          maxLength={maxLength}
          className={clsx(
            "w-full rounded-lg border bg-cream px-4 py-3 text-inkwell font-sans",
            "placeholder:text-sepia-light resize-none",
            "transition-colors duration-150",
            "focus:outline-none focus:border-amber-story focus:ring-2 focus:ring-amber-story/20",
            error
              ? "border-rose"
              : "border-aged hover:border-sepia-light",
            className
          )}
          {...props}
        />
        <div className="flex items-center justify-between">
          <div>
            {error && <p className="text-sm text-rose font-sans">{error}</p>}
            {hint && !error && (
              <p className="text-sm text-sepia-light font-sans">{hint}</p>
            )}
          </div>
          {showCount && maxLength && (
            <p className={clsx(
              "text-xs font-sans",
              charCount > maxLength * 0.9 ? "text-rose" : "text-sepia-light"
            )}>
              {charCount}/{maxLength}
            </p>
          )}
        </div>
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;
