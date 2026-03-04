import { clsx } from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "pro" | "free" | "success";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium font-sans",
        {
          "bg-stone-100 text-stone-700": variant === "default",
          "bg-brand-coral text-white": variant === "pro",
          "bg-brand-peach text-brand-charcoal": variant === "free",
          "bg-brand-sage/20 text-green-800": variant === "success",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
