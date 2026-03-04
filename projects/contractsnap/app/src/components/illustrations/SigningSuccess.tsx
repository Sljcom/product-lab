import clsx from "clsx";

interface SigningSuccessProps {
  className?: string;
}

export default function SigningSuccess({ className }: SigningSuccessProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Document underneath */}
      <rect
        x="50"
        y="80"
        width="100"
        height="70"
        rx="4"
        fill="white"
        stroke="#E2E8F0"
        strokeWidth="1.5"
      />

      {/* Document lines */}
      <rect x="62" y="92" width="56" height="2.5" rx="1.25" fill="#E2E8F0" />
      <rect x="62" y="100" width="64" height="2.5" rx="1.25" fill="#E2E8F0" />
      <rect x="62" y="108" width="48" height="2.5" rx="1.25" fill="#E2E8F0" />
      <rect x="62" y="120" width="40" height="2.5" rx="1.25" fill="#E2E8F0" />
      <rect x="62" y="128" width="52" height="2.5" rx="1.25" fill="#E2E8F0" />

      {/* Signature scribble on document */}
      <path
        d="M68 138C72 134 76 138 80 136C84 134 86 138 90 136"
        stroke="#0D9488"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left hand */}
      <g transform="translate(56, 32)">
        {/* Wrist / arm */}
        <rect x="-14" y="16" width="18" height="28" rx="8" fill="#0D9488" />
        {/* Palm */}
        <rect x="-6" y="4" width="22" height="24" rx="6" fill="#0D9488" />
        {/* Thumb */}
        <rect x="12" y="10" width="8" height="14" rx="4" fill="#14B8A6" />
        {/* Fingers */}
        <rect x="-4" y="-6" width="7" height="16" rx="3.5" fill="#14B8A6" />
        <rect x="4" y="-8" width="7" height="18" rx="3.5" fill="#0D9488" />
        <rect x="12" y="-4" width="7" height="16" rx="3.5" fill="#14B8A6" />
      </g>

      {/* Right hand (mirrored) */}
      <g transform="translate(144, 32) scale(-1, 1)">
        {/* Wrist / arm */}
        <rect x="-14" y="16" width="18" height="28" rx="8" fill="#0D9488" />
        {/* Palm */}
        <rect x="-6" y="4" width="22" height="24" rx="6" fill="#0D9488" />
        {/* Thumb */}
        <rect x="12" y="10" width="8" height="14" rx="4" fill="#14B8A6" />
        {/* Fingers */}
        <rect x="-4" y="-6" width="7" height="16" rx="3.5" fill="#14B8A6" />
        <rect x="4" y="-8" width="7" height="18" rx="3.5" fill="#0D9488" />
        <rect x="12" y="-4" width="7" height="16" rx="3.5" fill="#14B8A6" />
      </g>

      {/* Handshake overlap area — clasped fingers */}
      <ellipse cx="100" cy="42" rx="8" ry="6" fill="#0F766E" opacity="0.3" />

      {/* Emerald checkmark overlay */}
      <circle cx="100" cy="70" r="14" fill="#10B981" opacity="0.15" />
      <circle cx="100" cy="70" r="14" fill="none" stroke="#10B981" strokeWidth="2" />
      <path
        d="M92 70L98 76L110 64"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Sparkle accents */}
      <g transform="translate(130, 22)">
        <path
          d="M0 -3L0.8 -0.8L3 0L0.8 0.8L0 3L-0.8 0.8L-3 0L-0.8 -0.8Z"
          fill="#10B981"
        />
      </g>
      <g transform="translate(68, 16)">
        <path
          d="M0 -2.5L0.6 -0.6L2.5 0L0.6 0.6L0 2.5L-0.6 0.6L-2.5 0L-0.6 -0.6Z"
          fill="#14B8A6"
        />
      </g>
      <circle cx="160" cy="60" r="1.5" fill="#10B981" opacity="0.5" />
      <circle cx="42" cy="50" r="1.2" fill="#14B8A6" opacity="0.4" />
    </svg>
  );
}
