interface SpeedCardBackgroundProps {
  className?: string;
}

function SpeedCardBackground({ className }: SpeedCardBackgroundProps) {
  return (
    <svg
      viewBox="0 0 1200 630"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {/* Grid pattern */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2E2E42" strokeWidth="0.5" opacity="0.4" />
        </pattern>
        <linearGradient id="fadeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0F0F13" stopOpacity="0" />
          <stop offset="1" stopColor="#0F0F13" stopOpacity="0.8" />
        </linearGradient>
        <radialGradient id="glow" cx="0.5" cy="0.3">
          <stop offset="0" stopColor="#7C6DFA" stopOpacity="0.15" />
          <stop offset="1" stopColor="#7C6DFA" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Background */}
      <rect width="1200" height="630" fill="#0F0F13" />

      {/* Glow */}
      <rect width="1200" height="630" fill="url(#glow)" />

      {/* Grid */}
      <rect width="1200" height="630" fill="url(#grid)" />

      {/* Fade at bottom */}
      <rect width="1200" height="630" fill="url(#fadeGrad)" />

      {/* Brand gradient strip at bottom */}
      <defs>
        <linearGradient id="brandStrip" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7C6DFA" />
          <stop offset="1" stopColor="#22D3A0" />
        </linearGradient>
      </defs>
      <rect x="0" y="618" width="1200" height="12" fill="url(#brandStrip)" />
    </svg>
  );
}

export default SpeedCardBackground;
