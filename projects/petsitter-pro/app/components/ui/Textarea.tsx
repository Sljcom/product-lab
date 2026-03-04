import { clsx } from "clsx";
import { forwardRef } from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, hint, error, className, id, ...props }, ref) => {
    const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={fieldId} className="text-sm font-medium text-warm-600">{label}</label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
          className={clsx(
            "w-full rounded-xl border bg-white px-3 py-2 text-sm text-warm-900 placeholder:text-warm-300 resize-y transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent",
            error ? "border-danger ring-1 ring-danger" : "border-warm-200 hover:border-warm-300",
            className
          )}
          {...props}
        />
        {hint && !error && <p id={`${fieldId}-hint`} className="text-xs text-warm-400">{hint}</p>}
        {error && <p id={`${fieldId}-error`} role="alert" className="text-xs text-danger">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
export default Textarea;
