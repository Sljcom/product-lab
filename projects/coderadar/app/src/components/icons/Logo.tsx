import { cn } from "@/lib/utils/cn";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className={iconSizes[size]}
        aria-hidden="true"
      >
        {/* Radar base arc */}
        <path
          d="M20 38C30.9 38 38 30.9 38 20"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M20 32C26.6 32 32 26.6 32 20"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M20 26C23.3 26 26 23.3 26 20"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Sweep line */}
        <line
          x1="20"
          y1="20"
          x2="20"
          y2="4"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Center dot */}
        <circle cx="20" cy="20" r="2.5" fill="#2563EB" />
        {/* Code bracket blip */}
        <path
          d="M13 14L9 20L13 26"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 14L31 20L27 26"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span className={cn("font-bold tracking-tight", textSizes[size])}>
          <span className="text-text-primary">Code</span>
          <span className="text-radar-600">Radar</span>
        </span>
      )}
    </div>
  );
}

export default Logo;
