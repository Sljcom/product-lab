import clsx from "clsx";

interface LogoProps {
  className?: string;
  variant?: "full" | "icon";
}

export function Logo({ className, variant = "full" }: LogoProps) {
  if (variant === "icon") {
    return (
      <svg viewBox="0 0 32 32" className={clsx("text-primary-600", className)} fill="none">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M16 6v2M16 24v2M12 10c0-1.1.9-2 2-2h3a3 3 0 010 6h-2a3 3 0 000 6h3a2 2 0 002-2"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 16h3M21 16h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
    );
  }

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-primary-600" fill="none">
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M16 6v2M16 24v2M12 10c0-1.1.9-2 2-2h3a3 3 0 010 6h-2a3 3 0 000 6h3a2 2 0 002-2"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M8 16h3M21 16h3" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
      </svg>
      <span className="font-heading text-xl font-bold text-text-primary">
        Cash<span className="text-primary-600">Pulse</span>
      </span>
    </div>
  );
}
