import clsx from "clsx";
import { forwardRef } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label className="text-sm font-medium text-sepia font-sans">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={clsx(
            "w-full rounded-lg border bg-cream px-4 py-2.5 text-inkwell font-sans",
            "placeholder:text-sepia-light",
            "transition-colors duration-150",
            "focus:outline-none focus:border-amber-story focus:ring-2 focus:ring-amber-story/20",
            error
              ? "border-rose"
              : "border-aged hover:border-sepia-light",
            className
          )}
          {...props}
        />
        {error && <p className="text-sm text-rose font-sans">{error}</p>}
        {hint && !error && (
          <p className="text-sm text-sepia-light font-sans">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
