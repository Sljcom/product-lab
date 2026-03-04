interface NotFoundProps {
  className?: string;
}

export function NotFound({ className = "w-64 h-64" }: NotFoundProps) {
  return (
    <svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 404 text */}
      <text
        x="140"
        y="110"
        textAnchor="middle"
        fontSize="80"
        fontWeight="700"
        fontFamily="DM Serif Display, serif"
        fill="#2D1B69"
        opacity="0.1"
      >
        404
      </text>

      {/* Scattered color swatches */}
      <rect x="20" y="40" width="40" height="40" rx="10" fill="#F06449" opacity="0.6" transform="rotate(-12 40 60)" />
      <rect x="80" y="20" width="32" height="32" rx="8" fill="#F5C842" opacity="0.7" transform="rotate(8 96 36)" />
      <rect x="190" y="50" width="36" height="36" rx="9" fill="#2D1B69" opacity="0.5" transform="rotate(15 208 68)" />
      <rect x="220" y="120" width="28" height="28" rx="7" fill="#3A7D44" opacity="0.55" transform="rotate(-8 234 134)" />
      <rect x="40" y="130" width="32" height="32" rx="8" fill="#5B3FB5" opacity="0.4" transform="rotate(20 56 146)" />

      {/* Large magnifying glass */}
      <circle cx="140" cy="95" r="38" stroke="#2D1B69" strokeWidth="8" opacity="0.15" />
      <path d="M166 121 L184 139" stroke="#2D1B69" strokeWidth="10" strokeLinecap="round" opacity="0.15" />
      <circle cx="140" cy="95" r="38" stroke="#E8E4DF" strokeWidth="3" />
      <path d="M166 121 L184 139" stroke="#E8E4DF" strokeWidth="5" strokeLinecap="round" />

      {/* Question mark inside magnifier */}
      <text
        x="140"
        y="104"
        textAnchor="middle"
        fontSize="36"
        fontWeight="700"
        fontFamily="DM Serif Display, serif"
        fill="#5B3FB5"
      >
        ?
      </text>
    </svg>
  );
}
