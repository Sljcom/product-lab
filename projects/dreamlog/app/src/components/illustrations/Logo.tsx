import { cn } from "@/lib/utils/cn";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        className="h-9 w-9 shrink-0"
        aria-hidden="true"
      >
        {/* Crescent moon shape */}
        <circle cx="18" cy="20" r="14" fill="url(#logo-moon-grad)" />
        <circle cx="24" cy="15" r="11" fill="#0F172A" />

        {/* Wave / journal line integrated with the moon */}
        <path
          d="M6 28 Q14 22, 20 28 T34 28"
          stroke="url(#logo-wave-grad)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M10 33 Q18 27, 24 33 T38 33"
          stroke="url(#logo-wave-grad)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />

        {/* Small accent stars */}
        <circle cx="33" cy="10" r="1.2" fill="#A78BFA" opacity="0.7" />
        <circle cx="36" cy="18" r="0.8" fill="#5EEAD4" opacity="0.5" />
        <circle cx="30" cy="6" r="0.6" fill="#A78BFA" opacity="0.4" />

        <defs>
          <linearGradient
            id="logo-moon-grad"
            x1="4"
            y1="6"
            x2="32"
            y2="34"
          >
            <stop stopColor="#7C3AED" />
            <stop offset="0.6" stopColor="#A78BFA" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>
          <linearGradient
            id="logo-wave-grad"
            x1="6"
            y1="28"
            x2="38"
            y2="28"
          >
            <stop stopColor="#A78BFA" />
            <stop offset="1" stopColor="#14B8A6" />
          </linearGradient>
        </defs>
      </svg>

      {showText && (
        <span className="text-xl font-bold tracking-tight" style={{ fontFamily: "'Nunito Variable', sans-serif" }}>
          <span className="text-lavender">Dream</span>
          <span className="text-teal">Log</span>
        </span>
      )}
    </div>
  );
}
