interface PrivacyIllustrationProps {
  className?: string;
}

export function PrivacyIllustration({ className }: PrivacyIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background glow */}
      <circle cx="120" cy="85" r="65" fill="#eff6ff" opacity="0.6" />
      <circle cx="120" cy="85" r="45" fill="#dbeafe" opacity="0.4" />

      {/* Main shield */}
      <g transform="translate(120, 80)">
        <path
          d="M0 -40L35 -25V5C35 25 18 40 0 48C-18 40 -35 25 -35 5V-25L0 -40Z"
          fill="white"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Shield inner fill */}
        <path
          d="M0 -32L28 -20V4C28 20 15 32 0 38C-15 32 -28 20 -28 4V-20L0 -32Z"
          fill="#eff6ff"
          opacity="0.5"
        />
        {/* Lock body */}
        <rect x="-10" y="-6" width="20" height="16" rx="3" fill="#2563eb" opacity="0.9" />
        {/* Lock shackle */}
        <path
          d="M-6 -6V-12C-6 -16.5 -3.5 -19 0 -19C3.5 -19 6 -16.5 6 -12V-6"
          stroke="#2563eb"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Keyhole */}
        <circle cx="0" cy="2" r="3" fill="white" />
        <rect x="-1.5" y="2" width="3" height="5" rx="1" fill="white" />
      </g>

      {/* Left data stream */}
      <g opacity="0.4">
        <rect x="30" y="50" width="24" height="4" rx="2" fill="#93c5fd" />
        <rect x="35" y="58" width="16" height="4" rx="2" fill="#bfdbfe" />
        <rect x="28" y="66" width="20" height="4" rx="2" fill="#93c5fd" />
        <rect x="32" y="74" width="14" height="4" rx="2" fill="#dbeafe" />
      </g>

      {/* Right data stream */}
      <g opacity="0.4">
        <rect x="185" y="55" width="22" height="4" rx="2" fill="#f0abfc" />
        <rect x="190" y="63" width="14" height="4" rx="2" fill="#f5d0fe" />
        <rect x="183" y="71" width="18" height="4" rx="2" fill="#f0abfc" />
        <rect x="188" y="79" width="12" height="4" rx="2" fill="#fae8ff" />
      </g>

      {/* Checkmark badge (top-right) */}
      <g transform="translate(170, 35)">
        <circle r="12" fill="#ecfdf5" stroke="#34d399" strokeWidth="1.5" />
        <path
          d="M-5 0L-1.5 3.5L5.5 -3"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Eye-slash icon (top-left, privacy) */}
      <g transform="translate(60, 38)" opacity="0.5">
        <circle r="10" fill="#fdf4ff" stroke="#d946ef" strokeWidth="1" />
        <path
          d="M-5 0C-5 0 -2.5 -3 0 -3C2.5 -3 5 0 5 0C5 0 2.5 3 0 3C-2.5 3 -5 0 -5 0Z"
          stroke="#a21caf"
          strokeWidth="1.2"
          fill="none"
        />
        <line x1="-4" y1="4" x2="4" y2="-4" stroke="#a21caf" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Document icon (bottom-left) */}
      <g transform="translate(50, 120)" opacity="0.5">
        <rect x="0" y="0" width="18" height="22" rx="2" fill="white" stroke="#93c5fd" strokeWidth="1.5" />
        <rect x="4" y="5" width="10" height="2" rx="1" fill="#93c5fd" />
        <rect x="4" y="10" width="8" height="2" rx="1" fill="#bfdbfe" />
        <rect x="4" y="15" width="6" height="2" rx="1" fill="#dbeafe" />
      </g>

      {/* Key icon (bottom-right) */}
      <g transform="translate(185, 125)" opacity="0.4">
        <circle r="6" fill="none" stroke="#c026d3" strokeWidth="1.5" />
        <line x1="6" y1="0" x2="16" y2="0" stroke="#c026d3" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="14" y1="0" x2="14" y2="4" stroke="#c026d3" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* Decorative dots */}
      <circle cx="35" cy="95" r="2" fill="#2563eb" opacity="0.15" />
      <circle cx="205" cy="100" r="1.5" fill="#d946ef" opacity="0.2" />
      <circle cx="95" cy="148" r="1.5" fill="#93c5fd" opacity="0.25" />
      <circle cx="155" cy="152" r="2" fill="#2563eb" opacity="0.1" />

      {/* Shadow */}
      <ellipse cx="120" cy="165" rx="55" ry="5" fill="#2563eb" opacity="0.08" />
    </svg>
  );
}
