import clsx from "clsx";

interface NotFoundProps {
  className?: string;
}

export default function NotFound({ className }: NotFoundProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Document behind magnifying glass */}
      <g transform="translate(70, 16)">
        {/* Top half of torn document */}
        <rect
          x="0"
          y="0"
          width="80"
          height="56"
          rx="4"
          fill="white"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {/* Document lines - top section */}
        <rect x="12" y="12" width="56" height="3" rx="1.5" fill="#E2E8F0" />
        <rect x="12" y="22" width="48" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="30" width="52" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="38" width="40" height="2.5" rx="1.25" fill="#E2E8F0" />

        {/* Torn/jagged edge at bottom of top piece */}
        <path
          d="M0 52L6 56L14 50L22 56L30 52L38 58L46 52L54 56L62 50L70 56L80 52"
          stroke="#E2E8F0"
          strokeWidth="1.5"
          fill="white"
        />
      </g>

      {/* Bottom half of torn document (slightly offset) */}
      <g transform="translate(74, 74)">
        {/* Torn top edge */}
        <path
          d="M0 4L6 0L14 6L22 0L30 4L38 -2L46 4L54 0L62 6L70 0L76 4V56C76 58.2 74.2 60 72 60H4C1.8 60 0 58.2 0 56V4Z"
          fill="white"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {/* Document lines - bottom section */}
        <rect x="10" y="16" width="44" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="10" y="24" width="52" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="10" y="32" width="36" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="10" y="44" width="30" height="2.5" rx="1.25" fill="#E2E8F0" />
      </g>

      {/* Magnifying glass */}
      <g transform="translate(58, 44)">
        {/* Glass circle */}
        <circle
          cx="0"
          cy="0"
          r="32"
          fill="white"
          fillOpacity="0.2"
          stroke="#0D9488"
          strokeWidth="3"
        />
        {/* Inner ring highlight */}
        <circle
          cx="0"
          cy="0"
          r="28"
          fill="none"
          stroke="#14B8A6"
          strokeWidth="1"
          opacity="0.4"
        />
        {/* Glass reflection */}
        <path
          d="M-14 -22C-8 -28 4 -30 12 -26"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />

        {/* Handle */}
        <line
          x1="22"
          y1="22"
          x2="46"
          y2="46"
          stroke="#0F766E"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Handle grip detail */}
        <line
          x1="34"
          y1="34"
          x2="44"
          y2="44"
          stroke="#0D9488"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>

      {/* Question mark inside magnifying glass */}
      <text
        x="58"
        y="52"
        fontFamily="system-ui, sans-serif"
        fontWeight="700"
        fontSize="24"
        fill="#94A3B8"
        textAnchor="middle"
        opacity="0.6"
      >
        ?
      </text>

      {/* Small decorative elements */}
      <circle cx="170" cy="30" r="2" fill="#14B8A6" opacity="0.3" />
      <circle cx="28" cy="100" r="1.5" fill="#0D9488" opacity="0.25" />
      <circle cx="178" cy="120" r="1.8" fill="#14B8A6" opacity="0.2" />
    </svg>
  );
}
