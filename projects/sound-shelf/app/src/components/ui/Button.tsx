import clsx from "clsx";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  isLoading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  isLoading = false,
  children,
  onClick,
  type = "button",
  className,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2 text-base": size === "md",
          "px-6 py-3 text-lg": size === "lg",
        },
        {
          "bg-amber-500 text-slate-950 font-semibold hover:bg-amber-400 active:bg-amber-600":
            variant === "primary",
          "border border-slate-700 text-slate-200 hover:border-slate-500 hover:bg-slate-800":
            variant === "secondary",
          "text-slate-300 hover:bg-slate-800 hover:text-slate-100":
            variant === "ghost",
          "text-red-400 hover:bg-red-950/30 border border-red-800/40 hover:border-red-700/60":
            variant === "danger",
        },
        (disabled || isLoading) && "pointer-events-none opacity-50",
        className
      )}
    >
      {isLoading && (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
      )}
      {children}
    </button>
  );
}

export default Button;
