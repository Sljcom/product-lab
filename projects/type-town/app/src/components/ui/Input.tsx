import { useId } from "react";
import { cn } from "@/lib/utils";

interface InputProps {
  label?: string;
  error?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "email" | "password";
  disabled?: boolean;
  className?: string;
  autoFocus?: boolean;
  maxLength?: number;
}

function Input({
  label,
  error,
  placeholder,
  value,
  onChange,
  type = "text",
  disabled = false,
  className,
  autoFocus,
  maxLength,
}: InputProps) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-brand-text-secondary">
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "rounded-lg border bg-brand-surface px-4 py-2.5 text-brand-text placeholder-brand-text-muted",
          "transition-colors duration-200",
          "focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-1 focus:ring-offset-brand-bg",
          error
            ? "border-brand-error"
            : "border-brand-border hover:border-brand-text-muted",
          disabled && "opacity-50 cursor-not-allowed",
        )}
      />
      {error && <p id={`${id}-error`} className="text-sm text-brand-error">{error}</p>}
    </div>
  );
}

export default Input;
