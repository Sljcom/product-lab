interface NotFoundIllustrationProps {
  className?: string;
}

export function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* T-shirt outline — broken/torn */}
      <path
        d="M60 55L75 42H125L140 55L130 65V120H70V65L60 55Z"
        fill="#f0f0f5"
        stroke="#d1d5db"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeDasharray="6 3"
      />
      {/* Neckline */}
      <path
        d="M80 42C80 48 86 53 100 53C114 53 120 48 120 42"
        stroke="#d1d5db"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Big "404" text on the shirt */}
      <text
        x="100"
        y="95"
        textAnchor="middle"
        fontSize="28"
        fontWeight="bold"
        fill="#9ca3af"
        fontFamily="system-ui, sans-serif"
      >
        404
      </text>
      {/* Question mark floating top-right */}
      <text
        x="150"
        y="38"
        textAnchor="middle"
        fontSize="20"
        fontWeight="bold"
        fill="#c084fc"
        fontFamily="system-ui, sans-serif"
        opacity="0.7"
      >
        ?
      </text>
      {/* Question mark floating top-left */}
      <text
        x="50"
        y="45"
        textAnchor="middle"
        fontSize="14"
        fontWeight="bold"
        fill="#818cf8"
        fontFamily="system-ui, sans-serif"
        opacity="0.5"
      >
        ?
      </text>
      {/* Magnifying glass searching */}
      <circle
        cx="155"
        cy="115"
        r="16"
        stroke="#6366f1"
        strokeWidth="3"
        fill="none"
        opacity="0.4"
      />
      <line
        x1="166"
        y1="127"
        x2="178"
        y2="139"
        stroke="#6366f1"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
