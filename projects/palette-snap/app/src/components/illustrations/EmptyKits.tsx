interface EmptyKitsProps {
  className?: string;
}

export function EmptyKits({ className = "w-48 h-48" }: EmptyKitsProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background canvas */}
      <rect x="40" y="50" width="120" height="100" rx="16" fill="#F0EDF9" stroke="#D9D0F0" strokeWidth="1.5" />
      {/* Empty swatch placeholders */}
      <rect x="56" y="72" width="22" height="22" rx="6" fill="#D9D0F0" />
      <rect x="84" y="72" width="22" height="22" rx="6" fill="#D9D0F0" />
      <rect x="112" y="72" width="22" height="22" rx="6" fill="#D9D0F0" />
      {/* Text placeholders */}
      <rect x="56" y="106" width="88" height="8" rx="4" fill="#D9D0F0" />
      <rect x="56" y="120" width="64" height="8" rx="4" fill="#D9D0F0" />

      {/* Floating color dots */}
      <circle cx="30" cy="80" r="10" fill="#F06449" opacity="0.4" />
      <circle cx="170" cy="60" r="8" fill="#F5C842" opacity="0.5" />
      <circle cx="160" cy="140" r="12" fill="#2D1B69" opacity="0.2" />
      <circle cx="40" cy="150" r="7" fill="#3A7D44" opacity="0.35" />

      {/* Plus icon in center */}
      <circle cx="100" cy="91" r="16" fill="white" />
      <path d="M100 83 L100 99 M92 91 L108 91" stroke="#5B3FB5" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
