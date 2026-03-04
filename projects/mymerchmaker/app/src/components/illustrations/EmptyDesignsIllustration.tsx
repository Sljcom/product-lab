interface EmptyDesignsIllustrationProps {
  className?: string;
}

export function EmptyDesignsIllustration({ className }: EmptyDesignsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Canvas/artboard outline — dashed to indicate empty */}
      <rect
        x="50"
        y="30"
        width="100"
        height="80"
        rx="6"
        stroke="#c4b5fd"
        strokeWidth="2"
        strokeDasharray="6 4"
        fill="none"
        opacity="0.5"
      />
      {/* Inner canvas fill for depth */}
      <rect
        x="56"
        y="36"
        width="88"
        height="68"
        rx="3"
        fill="#ede9fe"
        opacity="0.3"
      />

      {/* Paintbrush icon — top-left, angled */}
      <g transform="translate(32, 20) rotate(-25, 12, 12)" opacity="0.45">
        <rect x="9" y="4" width="6" height="14" rx="1" fill="#a78bfa" />
        <rect x="8" y="18" width="8" height="4" rx="1" fill="#7c3aed" />
        <path d="M10 22L12 30L14 22" fill="#7c3aed" opacity="0.7" />
      </g>

      {/* Pen tool cursor — top-right */}
      <g transform="translate(152, 28)" opacity="0.4">
        <path d="M4 0L8 14L4 11L0 14L4 0Z" fill="#a78bfa" />
        <circle cx="4" cy="16" r="2" fill="#c4b5fd" />
      </g>

      {/* Mountain landscape placeholder inside canvas */}
      <path
        d="M70 90L82 65L90 78L100 55L115 85L125 72L135 90"
        stroke="#a78bfa"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.3"
      />
      {/* Sun placeholder */}
      <circle cx="120" cy="50" r="6" fill="#c4b5fd" opacity="0.2" />
      <circle cx="120" cy="50" r="8" stroke="#c4b5fd" strokeWidth="1" opacity="0.15" />

      {/* Sparkle — bottom-left */}
      <path
        d="M40 120L41.5 124.5L46 126L41.5 127.5L40 132L38.5 127.5L34 126L38.5 124.5L40 120Z"
        fill="#a78bfa"
        opacity="0.3"
      />
      {/* Sparkle — bottom-right */}
      <path
        d="M160 110L161 113L164 114L161 115L160 118L159 115L156 114L159 113L160 110Z"
        fill="#c4b5fd"
        opacity="0.25"
      />

      {/* Small color palette dots at bottom */}
      <circle cx="85" cy="128" r="4" fill="#7c3aed" opacity="0.3" />
      <circle cx="97" cy="128" r="4" fill="#a78bfa" opacity="0.3" />
      <circle cx="109" cy="128" r="4" fill="#c4b5fd" opacity="0.3" />
      <circle cx="121" cy="128" r="4" fill="#ede9fe" opacity="0.4" />
    </svg>
  );
}
