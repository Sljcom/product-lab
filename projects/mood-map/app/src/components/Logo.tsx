interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  className?: string;
}

export function Logo({ size = 32, showWordmark = true, className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="moodPinGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E8846A" />
            <stop offset="50%" stopColor="#7DC5A8" />
            <stop offset="100%" stopColor="#4AABA2" />
          </linearGradient>
        </defs>
        {/* Map pin shape */}
        <path
          d="M16 2C11.582 2 8 5.582 8 10C8 16.5 16 30 16 30C16 30 24 16.5 24 10C24 5.582 20.418 2 16 2Z"
          fill="url(#moodPinGradient)"
        />
        {/* Inner white circle */}
        <circle cx="16" cy="10" r="4.5" fill="white" opacity="0.9" />
      </svg>
      {showWordmark && (
        <span
          className="font-heading font-bold text-ink-primary"
          style={{ fontSize: size * 0.56 }}
        >
          MoodMap
        </span>
      )}
    </div>
  );
}
