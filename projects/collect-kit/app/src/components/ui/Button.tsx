import { forwardRef } from "react";
import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "md", loading = false, disabled, className, children, ...props },
    ref,
  ) {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={clsx(
          "inline-flex items-center justify-center font-heading font-medium transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
          "disabled:pointer-events-none disabled:opacity-50",
          {
            "px-3 py-1.5 text-sm rounded-button gap-1.5": size === "sm",
            "px-5 py-2.5 text-sm rounded-button gap-2": size === "md",
            "px-7 py-3 text-base rounded-button gap-2": size === "lg",
          },
          {
            "bg-amber text-bg hover:bg-amber-light active:brightness-90": variant === "primary",
            "border border-border bg-surface text-ivory hover:bg-surface-elevated active:bg-border": variant === "secondary",
            "text-ash hover:text-ivory hover:bg-surface-elevated active:bg-border": variant === "ghost",
            "bg-rose text-white hover:bg-red-500 active:bg-red-600": variant === "danger",
          },
          className,
        )}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        {children}
      </button>
    );
  },
);
