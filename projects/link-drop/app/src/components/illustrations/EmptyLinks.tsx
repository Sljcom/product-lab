interface EmptyLinksProps {
  className?: string;
}

export function EmptyLinks({ className }: EmptyLinksProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {/* Empty folder with link icon */}
      <rect x="40" y="40" width="120" height="85" rx="10" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1.5" />
      <rect x="40" y="35" width="50" height="12" rx="6" fill="#E2E8F0" />

      {/* Dashed inner area */}
      <rect
        x="55"
        y="60"
        width="90"
        height="50"
        rx="6"
        stroke="#94A3B8"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        opacity="0.5"
      />

      {/* Link chain icon in center */}
      <path
        d="M93 88a5 5 0 010-7.07l2.83-2.83a5 5 0 017.07 0"
        stroke="#60A5FA"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M107 82a5 5 0 010 7.07l-2.83 2.83a5 5 0 01-7.07 0"
        stroke="#60A5FA"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="97" y1="87" x2="103" y2="83" stroke="#60A5FA" strokeWidth="2" strokeLinecap="round" />

      {/* Arrow pointing down */}
      <line x1="100" y1="100" x2="100" y2="112" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      <polyline points="95,108 100,113 105,108" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.5" />
    </svg>
  );
}
