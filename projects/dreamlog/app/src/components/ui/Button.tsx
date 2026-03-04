import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    { variant = "primary", size = "md", className, children, ...props },
    ref
  ) {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lavender focus-visible:ring-offset-2 focus-visible:ring-offset-night",
          "active:scale-[0.98]",
          {
            "px-3 py-1.5 text-sm": size === "sm",
            "px-5 py-2.5 text-base": size === "md",
            "px-7 py-3.5 text-lg": size === "lg",
          },
          {
            "bg-lavender text-white hover:bg-lavender-dark shadow-glow":
              variant === "primary",
            "border border-dusk-light bg-dusk text-moonlight hover:bg-dusk-light":
              variant === "secondary",
            "text-mist hover:text-moonlight hover:bg-dusk":
              variant === "ghost",
            "bg-coral/10 text-coral hover:bg-coral/20":
              variant === "danger",
          },
          props.disabled && "pointer-events-none opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
