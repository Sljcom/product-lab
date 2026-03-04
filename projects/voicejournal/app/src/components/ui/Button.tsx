import clsx from "clsx";
import { Loader2 } from "lucide-react";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  type?: "button" | "submit";
  children: React.ReactNode;
  onClick?: () => void;
}

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  type = "button",
  children,
  onClick,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-medium transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-4 py-2.5 text-base": size === "md",
          "px-6 py-3 text-lg": size === "lg",
        },
        {
          "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 focus-visible:ring-indigo-500":
            variant === "primary",
          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 active:bg-gray-100 focus-visible:ring-gray-400":
            variant === "secondary",
          "text-gray-600 hover:bg-gray-100 hover:text-gray-900 focus-visible:ring-gray-400":
            variant === "ghost",
          "bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus-visible:ring-red-500":
            variant === "danger",
        },
        (disabled || loading) && "pointer-events-none opacity-50",
        fullWidth && "w-full"
      )}
    >
      {loading && <Loader2 className="mr-2 size-4 animate-spin" />}
      {children}
    </button>
  );
}

export default Button;
