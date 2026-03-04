import clsx from "clsx";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center gap-2 font-heading font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight",
        "active:scale-[0.97]",
        {
          "px-3 py-1.5 text-sm rounded-md": size === "sm",
          "px-5 py-2.5 text-base rounded-[var(--radius-btn)]": size === "md",
          "px-7 py-3.5 text-lg rounded-[var(--radius-btn)]": size === "lg",
        },
        {
          "bg-violet-500 text-white hover:bg-violet-400 shadow-lg shadow-violet-500/25":
            variant === "primary",
          "border border-slate-soft text-slate-50 hover:bg-slate-soft/60 bg-charcoal":
            variant === "secondary",
          "text-lavender hover:text-slate-50 hover:bg-slate-soft/40":
            variant === "ghost",
          "bg-red-500 text-white hover:bg-red-400 shadow-lg shadow-red-500/25":
            variant === "danger",
        },
        disabled && "pointer-events-none opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
