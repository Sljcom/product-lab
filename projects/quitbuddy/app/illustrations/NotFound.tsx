export function NotFoundIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ground fog */}
      <ellipse cx="120" cy="165" rx="90" ry="10" fill="#E8E4DE" opacity="0.5" />

      {/* Path disappearing into fog */}
      <path
        d="M60 150 Q100 140 120 120 Q140 100 160 80"
        stroke="#7A7F88"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="8 12"
        opacity="0.5"
      />
      <path
        d="M80 155 Q110 148 130 135 Q150 120 170 100"
        stroke="#7A7F88"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="6 10"
        opacity="0.3"
      />

      {/* Fog patches */}
      <ellipse cx="90" cy="130" rx="35" ry="12" fill="#FAF7F2" opacity="0.9" />
      <ellipse cx="155" cy="110" rx="40" ry="14" fill="#FAF7F2" opacity="0.85" />
      <ellipse cx="120" cy="155" rx="55" ry="16" fill="#FAF7F2" opacity="0.95" />

      {/* 404 text — soft and warm */}
      <text
        x="120"
        y="72"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontWeight="300"
        fontSize="56"
        fill="#4A7C59"
        opacity="0.25"
      >
        404
      </text>

      {/* Candle — warmth in darkness */}
      <rect x="115" y="90" width="10" height="30" rx="2" fill="#F5C842" opacity="0.7" />
      {/* Wick */}
      <line x1="120" y1="90" x2="120" y2="84" stroke="#2D3142" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      {/* Flame */}
      <path
        d="M120 84 C118 80 116 76 119 72 C120 76 122 78 123 74 C125 78 122 82 120 84Z"
        fill="#E8766A"
        opacity="0.85"
      />
      <path
        d="M120 83 C119 80 118 78 120 75 C121 78 122 80 120 83Z"
        fill="#F5C842"
        opacity="0.9"
      />
      {/* Candleholder */}
      <rect x="112" y="118" width="16" height="4" rx="2" fill="#7A7F88" opacity="0.4" />
    </svg>
  );
}
