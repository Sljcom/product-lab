interface TermsIllustrationProps {
  className?: string;
}

export function TermsIllustration({ className }: TermsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background glow */}
      <circle cx="120" cy="85" r="65" fill="#fdf4ff" opacity="0.5" />
      <circle cx="120" cy="85" r="45" fill="#fae8ff" opacity="0.3" />

      {/* Main document */}
      <g transform="translate(92, 30)">
        {/* Document shadow */}
        <rect x="4" y="4" width="52" height="68" rx="4" fill="#e5e7eb" opacity="0.3" />
        {/* Document body */}
        <rect x="0" y="0" width="52" height="68" rx="4" fill="white" stroke="#c026d3" strokeWidth="2" />
        {/* Document fold */}
        <path d="M36 0V12H52" fill="#fdf4ff" stroke="#c026d3" strokeWidth="2" strokeLinejoin="round" />
        {/* Text lines */}
        <rect x="8" y="18" width="28" height="3" rx="1.5" fill="#c026d3" opacity="0.3" />
        <rect x="8" y="25" width="36" height="3" rx="1.5" fill="#e5e7eb" />
        <rect x="8" y="32" width="32" height="3" rx="1.5" fill="#e5e7eb" />
        <rect x="8" y="39" width="36" height="3" rx="1.5" fill="#e5e7eb" />
        <rect x="8" y="46" width="24" height="3" rx="1.5" fill="#e5e7eb" />
        {/* Signature line */}
        <line x1="8" y1="58" x2="36" y2="58" stroke="#c026d3" strokeWidth="1.5" strokeDasharray="3 2" opacity="0.5" />
        {/* Checkmark */}
        <g transform="translate(40, 54)">
          <circle r="5" fill="#ecfdf5" stroke="#34d399" strokeWidth="1" />
          <path d="M-2 0L-0.5 1.5L2.5 -1.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>

      {/* Scales of justice (left) */}
      <g transform="translate(45, 60)" opacity="0.5">
        {/* Pillar */}
        <line x1="12" y1="0" x2="12" y2="30" stroke="#a21caf" strokeWidth="1.5" />
        {/* Cross beam */}
        <line x1="0" y1="6" x2="24" y2="6" stroke="#a21caf" strokeWidth="1.5" strokeLinecap="round" />
        {/* Left pan */}
        <path d="M-2 6L0 16H8L10 6" fill="none" stroke="#a21caf" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Right pan */}
        <path d="M14 6L16 18H22L24 6" fill="none" stroke="#a21caf" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Base */}
        <rect x="6" y="30" width="12" height="3" rx="1.5" fill="#a21caf" opacity="0.3" />
      </g>

      {/* Handshake icon (right) */}
      <g transform="translate(175, 65)" opacity="0.4">
        <circle r="14" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1" />
        <path
          d="M-6 2L-3 -2L0 0L3 -2L6 2"
          stroke="#2563eb"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M-6 2L-3 4L0 2L3 4L6 2"
          stroke="#2563eb"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Pen icon (bottom-left) */}
      <g transform="translate(65, 125)" opacity="0.4">
        <line x1="0" y1="16" x2="14" y2="2" stroke="#c026d3" strokeWidth="2" strokeLinecap="round" />
        <path d="M14 2L16 0L18 2L16 4L14 2Z" fill="#c026d3" opacity="0.6" />
        <circle cx="0" cy="18" r="1" fill="#c026d3" />
      </g>

      {/* Stamp icon (bottom-right) */}
      <g transform="translate(170, 120)" opacity="0.4">
        <rect x="0" y="12" width="20" height="4" rx="2" fill="#93c5fd" />
        <path d="M4 12V8C4 6 6 4 10 4C14 4 16 6 16 8V12" fill="none" stroke="#93c5fd" strokeWidth="1.5" />
        <rect x="6" y="2" width="8" height="4" rx="1" fill="#dbeafe" stroke="#93c5fd" strokeWidth="1" />
      </g>

      {/* Decorative dots */}
      <circle cx="40" cy="40" r="2" fill="#c026d3" opacity="0.15" />
      <circle cx="200" cy="45" r="1.5" fill="#2563eb" opacity="0.2" />
      <circle cx="85" cy="145" r="1.5" fill="#d946ef" opacity="0.2" />
      <circle cx="165" cy="150" r="2" fill="#93c5fd" opacity="0.15" />

      {/* Shadow */}
      <ellipse cx="120" cy="165" rx="55" ry="5" fill="#c026d3" opacity="0.08" />
    </svg>
  );
}
