import clsx from "clsx";

interface ExpiredContractProps {
  className?: string;
}

export default function ExpiredContract({ className }: ExpiredContractProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Document */}
      <g transform="translate(90, 14)">
        <rect
          x="0"
          y="0"
          width="80"
          height="110"
          rx="4"
          fill="white"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {/* Document header */}
        <rect x="12" y="12" width="56" height="3.5" rx="1.75" fill="#E2E8F0" />

        {/* Document text lines */}
        <rect x="12" y="24" width="48" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="32" width="56" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="40" width="40" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="52" width="52" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="60" width="44" height="2.5" rx="1.25" fill="#E2E8F0" />
        <rect x="12" y="68" width="50" height="2.5" rx="1.25" fill="#E2E8F0" />

        {/* Signature area */}
        <line
          x1="12"
          y1="90"
          x2="68"
          y2="90"
          stroke="#94A3B8"
          strokeWidth="1"
          strokeDasharray="3 2"
        />
        <text
          x="12"
          y="100"
          fontFamily="system-ui, sans-serif"
          fontSize="5"
          fill="#94A3B8"
        >
          Signature
        </text>

        {/* Expired stamp overlay */}
        <g transform="translate(40, 50) rotate(-15)">
          <rect
            x="-28"
            y="-10"
            width="56"
            height="20"
            rx="2"
            fill="none"
            stroke="#EF4444"
            strokeWidth="2"
            opacity="0.6"
          />
          <text
            x="0"
            y="5"
            fontFamily="system-ui, sans-serif"
            fontWeight="700"
            fontSize="11"
            fill="#EF4444"
            textAnchor="middle"
            opacity="0.6"
          >
            EXPIRED
          </text>
        </g>
      </g>

      {/* Hourglass */}
      <g transform="translate(56, 24)">
        {/* Top frame bar */}
        <rect x="-24" y="0" width="48" height="4" rx="2" fill="#F59E0B" />

        {/* Bottom frame bar */}
        <rect x="-24" y="108" width="48" height="4" rx="2" fill="#F59E0B" />

        {/* Top glass bulb */}
        <path
          d="M-18 6C-18 6 -18 44 0 54C18 44 18 6 18 6"
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Bottom glass bulb */}
        <path
          d="M-18 106C-18 106 -18 68 0 58C18 68 18 106 18 106"
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Sand in top (small amount remaining) */}
        <path
          d="M-6 42C-6 42 -4 48 0 52C4 48 6 42 6 42"
          fill="#FBBF24"
          opacity="0.7"
        />

        {/* Falling sand stream */}
        <line
          x1="0"
          y1="52"
          x2="0"
          y2="60"
          stroke="#FBBF24"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Sand pile in bottom */}
        <path
          d="M-14 106C-14 96 -10 84 0 78C10 84 14 96 14 106"
          fill="#FBBF24"
          opacity="0.6"
        />

        {/* Sand particles falling */}
        <circle cx="-1" cy="64" r="0.8" fill="#FBBF24" />
        <circle cx="1" cy="68" r="0.6" fill="#FBBF24" />
        <circle cx="0" cy="72" r="0.7" fill="#FBBF24" />

        {/* Glass highlight */}
        <path
          d="M-12 12C-10 10 -6 10 -4 14"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
      </g>

      {/* Small decorative clock dots suggesting time passing */}
      <circle cx="24" cy="18" r="1.5" fill="#F59E0B" opacity="0.3" />
      <circle cx="16" cy="80" r="1.2" fill="#F59E0B" opacity="0.2" />
      <circle cx="180" cy="140" r="1.8" fill="#94A3B8" opacity="0.25" />
    </svg>
  );
}
