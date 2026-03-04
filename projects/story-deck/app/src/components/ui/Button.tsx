import clsx from "clsx";

interface ButtonProps {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  isLoading?: boolean;
  type?: "button" | "submit" | "reset";
  className?: string;
  onClick?: () => void;
  children: React.ReactNode;
}

function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  isLoading = false,
  type = "button",
  className,
  onClick,
  children,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-story focus-visible:ring-offset-2",
        "font-sans",
        {
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-base": size === "md",
          "px-7 py-3.5 text-lg": size === "lg",
        },
        {
          "bg-amber-story text-white hover:bg-amber-deep active:scale-[0.98] shadow-sm hover:shadow-md":
            variant === "primary",
          "border-2 border-aged bg-cream text-sepia hover:border-amber-story hover:text-amber-story":
            variant === "secondary",
          "text-sepia hover:bg-cream hover:text-inkwell":
            variant === "ghost",
          "bg-rose text-white hover:opacity-90":
            variant === "danger",
        },
        (disabled || isLoading) && "pointer-events-none opacity-50",
        className
      )}
    >
      {isLoading && (
        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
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
      )}
      {children}
    </button>
  );
}

export default Button;
