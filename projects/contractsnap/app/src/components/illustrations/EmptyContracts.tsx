import clsx from "clsx";

interface EmptyContractsProps {
  className?: string;
}

export default function EmptyContracts({ className }: EmptyContractsProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx("w-[200px]", className)}
    >
      {/* Folder back panel */}
      <path
        d="M30 50L30 140C30 142.2 31.8 144 34 144H166C168.2 144 170 142.2 170 140V58C170 55.8 168.2 54 166 54H105L95 42H34C31.8 42 30 43.8 30 46V50Z"
        fill="#F0FDFA"
        stroke="#99F6E4"
        strokeWidth="2"
      />

      {/* Folder tab */}
      <path
        d="M34 42C31.8 42 30 43.8 30 46V50H170V58C170 55.8 168.2 54 166 54H105L95 42H34Z"
        fill="#CCFBF1"
        stroke="#99F6E4"
        strokeWidth="2"
      />

      {/* Document peeking out at an angle */}
      <g transform="translate(100, 30) rotate(8)">
        {/* Document page */}
        <rect
          x="-30"
          y="-10"
          width="60"
          height="80"
          rx="3"
          fill="white"
          stroke="#E2E8F0"
          strokeWidth="1.5"
        />

        {/* Document header */}
        <rect x="-20" y="2" width="40" height="3" rx="1.5" fill="#E2E8F0" />

        {/* Document lines */}
        <rect x="-20" y="12" width="36" height="2" rx="1" fill="#E2E8F0" />
        <rect x="-20" y="19" width="40" height="2" rx="1" fill="#E2E8F0" />
        <rect x="-20" y="26" width="28" height="2" rx="1" fill="#E2E8F0" />
        <rect x="-20" y="36" width="34" height="2" rx="1" fill="#E2E8F0" />
        <rect x="-20" y="43" width="38" height="2" rx="1" fill="#E2E8F0" />
        <rect x="-20" y="50" width="24" height="2" rx="1" fill="#E2E8F0" />

        {/* Corner fold */}
        <path
          d="M18 -10L30 -10L30 2L18 -10Z"
          fill="#F1F5F9"
          stroke="#E2E8F0"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </g>

      {/* Folder front panel (covers bottom of document) */}
      <path
        d="M26 60V140C26 143.3 28.7 146 32 146H168C171.3 146 174 143.3 174 140V64C174 60.7 171.3 58 168 58H26V60Z"
        fill="#F0FDFA"
        stroke="#99F6E4"
        strokeWidth="2"
        opacity="0.85"
      />

      {/* Subtle folder detail lines */}
      <line x1="50" y1="130" x2="150" y2="130" stroke="#CCFBF1" strokeWidth="1" />
      <line x1="60" y1="138" x2="140" y2="138" stroke="#CCFBF1" strokeWidth="1" />
    </svg>
  );
}
