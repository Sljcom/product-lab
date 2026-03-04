import clsx from "clsx";

interface FirstContractProps {
  className?: string;
}

export default function FirstContract({ className }: FirstContractProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Document body */}
      <rect
        x="40"
        y="10"
        width="100"
        height="130"
        rx="4"
        fill="white"
        stroke="#E2E8F0"
        strokeWidth="2"
      />

      {/* Document header line */}
      <rect x="56" y="26" width="68" height="4" rx="2" fill="#E2E8F0" />

      {/* Document text lines */}
      <rect x="56" y="42" width="60" height="3" rx="1.5" fill="#E2E8F0" />
      <rect x="56" y="52" width="68" height="3" rx="1.5" fill="#E2E8F0" />
      <rect x="56" y="62" width="50" height="3" rx="1.5" fill="#E2E8F0" />
      <rect x="56" y="76" width="64" height="3" rx="1.5" fill="#E2E8F0" />
      <rect x="56" y="86" width="56" height="3" rx="1.5" fill="#E2E8F0" />

      {/* Signature line */}
      <line
        x1="56"
        y1="115"
        x2="124"
        y2="115"
        stroke="#94A3B8"
        strokeWidth="1"
        strokeDasharray="4 2"
      />
      <text
        x="56"
        y="126"
        fontFamily="system-ui, sans-serif"
        fontSize="6"
        fill="#94A3B8"
      >
        Signature
      </text>

      {/* Pen drawing a checkmark on the document */}
      <path
        d="M72 108L82 118L104 96"
        stroke="#0D9488"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Pen shape */}
      <g transform="translate(104, 96) rotate(-45)">
        {/* Pen body */}
        <rect x="-2" y="-20" width="4" height="16" rx="1" fill="#0D9488" />
        {/* Pen nib */}
        <path d="M-2 -4L0 2L2 -4Z" fill="#0F766E" />
        {/* Pen clip */}
        <rect x="2" y="-18" width="1.5" height="8" rx="0.5" fill="#0F766E" />
      </g>

      {/* Sparkle stars around the checkmark area */}
      {/* Sparkle 1 - top right */}
      <g transform="translate(120, 88)">
        <path
          d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"
          fill="#14B8A6"
        />
      </g>

      {/* Sparkle 2 - right */}
      <g transform="translate(130, 102)">
        <path
          d="M0 -3L0.8 -0.8L3 0L0.8 0.8L0 3L-0.8 0.8L-3 0L-0.8 -0.8Z"
          fill="#0D9488"
        />
      </g>

      {/* Sparkle 3 - top */}
      <g transform="translate(108, 82)">
        <path
          d="M0 -2.5L0.6 -0.6L2.5 0L0.6 0.6L0 2.5L-0.6 0.6L-2.5 0L-0.6 -0.6Z"
          fill="#14B8A6"
        />
      </g>

      {/* Small dot sparkles */}
      <circle cx="126" cy="94" r="1.2" fill="#14B8A6" />
      <circle cx="115" cy="80" r="1" fill="#0D9488" />
      <circle cx="134" cy="110" r="0.8" fill="#14B8A6" />
    </svg>
  );
}
