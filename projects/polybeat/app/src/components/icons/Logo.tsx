interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-full aspect-square" fill="none">
        {/* Geometric waveform logo */}
        <defs>
          <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="100%" stopColor="#ff00e5" />
          </linearGradient>
        </defs>
        <polygon
          points="16,2 28,9 28,23 16,30 4,23 4,9"
          stroke="url(#logoGrad)"
          strokeWidth="2"
          fill="none"
        />
        {/* Inner beat visualization bars */}
        <rect x="10" y="12" width="3" height="8" fill="#00f5ff" opacity="0.9" rx="1" />
        <rect x="14.5" y="9" width="3" height="14" fill="#ff00e5" opacity="0.9" rx="1" />
        <rect x="19" y="11" width="3" height="10" fill="#8b5cf6" opacity="0.9" rx="1" />
      </svg>
      {showText && (
        <span className="font-display text-xl font-black tracking-wider bg-gradient-to-r from-cyan-beat to-magenta-pulse bg-clip-text text-transparent">
          POLYBEAT
        </span>
      )}
    </div>
  );
}
