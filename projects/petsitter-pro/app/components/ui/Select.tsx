import { clsx } from "clsx";
import { forwardRef } from "react";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, hint, error, options, placeholder, className, id, ...props }, ref) => {
    const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={fieldId} className="text-sm font-medium text-warm-600">{label}</label>
        )}
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined}
          className={clsx(
            "w-full rounded-xl border bg-white px-3 py-2 text-sm text-warm-900 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent appearance-none cursor-pointer",
            error ? "border-danger ring-1 ring-danger" : "border-warm-200 hover:border-warm-300",
            className
          )}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        {hint && !error && <p id={`${fieldId}-hint`} className="text-xs text-warm-400">{hint}</p>}
        {error && <p id={`${fieldId}-error`} role="alert" className="text-xs text-danger">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
export default Select;
