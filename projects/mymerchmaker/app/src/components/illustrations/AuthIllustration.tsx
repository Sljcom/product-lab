interface AuthIllustrationProps {
  className?: string;
}

export function AuthIllustration({ className }: AuthIllustrationProps) {
  return (
    <svg
      viewBox="0 0 400 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background circles */}
      <circle cx="200" cy="180" r="150" fill="url(#auth-bg-gradient)" opacity="0.15" />
      <circle cx="200" cy="180" r="110" fill="url(#auth-bg-gradient)" opacity="0.1" />

      {/* T-shirt shape */}
      <path
        d="M140 110 L160 95 L180 105 L200 100 L220 105 L240 95 L260 110 L290 130 L275 155 L255 145 L255 260 L145 260 L145 145 L125 155 L110 130 Z"
        fill="white"
        stroke="#2563eb"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Collar detail */}
      <path
        d="M180 105 Q190 118 200 120 Q210 118 220 105"
        fill="none"
        stroke="#2563eb"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Design on shirt — abstract mountain/sun */}
      <g transform="translate(170, 145)">
        <circle cx="30" cy="15" r="12" fill="#f59e0b" opacity="0.8" />
        <path
          d="M0 55 L20 25 L30 35 L45 15 L60 55 Z"
          fill="#c026d3"
          opacity="0.7"
        />
        <path
          d="M10 55 L30 30 L50 55 Z"
          fill="#2563eb"
          opacity="0.5"
        />
      </g>

      {/* Sparkle top-right */}
      <g transform="translate(290, 80)">
        <path
          d="M12 0 L14.5 9.5 L24 12 L14.5 14.5 L12 24 L9.5 14.5 L0 12 L9.5 9.5 Z"
          fill="#d946ef"
          opacity="0.8"
        />
      </g>

      {/* Sparkle bottom-left */}
      <g transform="translate(85, 230)">
        <path
          d="M8 0 L10 6 L16 8 L10 10 L8 16 L6 10 L0 8 L6 6 Z"
          fill="#2563eb"
          opacity="0.6"
        />
      </g>

      {/* Sparkle top-left */}
      <g transform="translate(105, 70)">
        <path
          d="M6 0 L7.5 4.5 L12 6 L7.5 7.5 L6 12 L4.5 7.5 L0 6 L4.5 4.5 Z"
          fill="#f59e0b"
          opacity="0.7"
        />
      </g>

      {/* Paint brush icon (left) */}
      <g transform="translate(95, 160) rotate(-20)">
        <rect x="0" y="0" width="6" height="22" rx="2" fill="#c026d3" opacity="0.6" />
        <rect x="-1" y="22" width="8" height="10" rx="1" fill="#a21caf" opacity="0.5" />
      </g>

      {/* Wand icon (right) */}
      <g transform="translate(300, 170) rotate(15)">
        <rect x="0" y="0" width="4" height="28" rx="2" fill="#2563eb" opacity="0.5" />
        <path
          d="M-2 -5 L2 -2 L6 -5 L4 0 L6 5 L2 2 L-2 5 L0 0 Z"
          fill="#f59e0b"
          opacity="0.7"
        />
      </g>

      {/* Small dots decoration */}
      <circle cx="130" cy="290" r="3" fill="#2563eb" opacity="0.3" />
      <circle cx="270" cy="290" r="3" fill="#c026d3" opacity="0.3" />
      <circle cx="320" cy="120" r="2.5" fill="#f59e0b" opacity="0.4" />
      <circle cx="80" cy="120" r="2" fill="#c026d3" opacity="0.3" />

      {/* Floating heart (gift theme) */}
      <g transform="translate(310, 230)">
        <path
          d="M10 5 Q10 0 6 0 Q2 0 2 5 Q2 8 10 14 Q18 8 18 5 Q18 0 14 0 Q10 0 10 5Z"
          fill="#ef4444"
          opacity="0.4"
        />
      </g>

      <defs>
        <radialGradient id="auth-bg-gradient" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#d946ef" />
        </radialGradient>
      </defs>
    </svg>
  );
}
