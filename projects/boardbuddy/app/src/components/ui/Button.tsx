import clsx from "clsx";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
  children: React.ReactNode;
  onClick?: () => void;
}

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  type = "button",
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-500",
        "active:scale-[0.98]",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-base": size === "md",
          "px-7 py-3.5 text-lg": size === "lg",
        },
        {
          "bg-indigo-500 text-white hover:bg-indigo-600 shadow-md shadow-indigo-500/25":
            variant === "primary",
          "border-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300":
            variant === "secondary",
          "text-slate-600 hover:bg-slate-100 hover:text-slate-900":
            variant === "ghost",
          "bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/25":
            variant === "danger",
        },
        fullWidth && "w-full",
        disabled && "pointer-events-none opacity-50"
      )}
    >
      {children}
    </button>
  );
}

export default Button;
