import clsx from "clsx";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  children,
  onClick,
  type = "button",
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-500",
        "active:scale-[0.98]",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-base": size === "md",
          "px-7 py-3.5 text-lg": size === "lg",
        },
        {
          "bg-green-600 text-white hover:bg-green-700 shadow-sm": variant === "primary",
          "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700": variant === "secondary",
          "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800": variant === "ghost",
          "bg-red-600 text-white hover:bg-red-700": variant === "danger",
        },
        fullWidth && "w-full",
        disabled && "pointer-events-none opacity-50",
      )}
    >
      {children}
    </button>
  );
}

export default Button;
