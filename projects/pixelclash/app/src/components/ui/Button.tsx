import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "outline";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold font-sans transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-void active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    primary:
      "bg-cyan text-void hover:bg-cyan-hover focus-visible:ring-cyan shadow-sm",
    secondary:
      "bg-slate text-white border border-dim hover:bg-dim hover:border-ash/50 focus-visible:ring-ash",
    ghost:
      "bg-transparent text-ash hover:text-white hover:bg-slate focus-visible:ring-ash",
    danger:
      "bg-hot-red/10 text-hot-red border border-hot-red/30 hover:bg-hot-red/20 focus-visible:ring-hot-red",
    outline:
      "bg-transparent text-cyan border border-cyan/40 hover:border-cyan hover:bg-cyan/5 focus-visible:ring-cyan",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled ?? isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
