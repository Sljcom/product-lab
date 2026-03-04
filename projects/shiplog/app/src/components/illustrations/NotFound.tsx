interface NotFoundProps {
  className?: string;
}

export function NotFoundIllustration({ className }: NotFoundProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Astronaut helmet */}
      <circle cx="100" cy="80" r="30" stroke="currentColor" strokeWidth="2" opacity="0.3" />
      <circle cx="100" cy="80" r="22" stroke="currentColor" strokeWidth="1.5" opacity="0.2" />
      {/* Visor reflection */}
      <path d="M88 72 Q95 68 108 74" stroke="currentColor" strokeWidth="1" opacity="0.15" strokeLinecap="round" />
      {/* Body */}
      <path d="M80 108 Q80 95 86 90 Q92 85 100 85 Q108 85 114 90 Q120 95 120 108" stroke="currentColor" strokeWidth="2" opacity="0.3" strokeLinecap="round" />
      {/* Tether line (broken/floating) */}
      <path d="M120 100 Q140 90 155 95 Q170 100 175 85" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.15" strokeDasharray="5 5" />
      {/* Stars */}
      <circle cx="40" cy="50" r="2" fill="currentColor" opacity="0.15" />
      <circle cx="160" cy="40" r="1.5" fill="currentColor" opacity="0.12" />
      <circle cx="30" cy="120" r="1.5" fill="currentColor" opacity="0.1" />
      <circle cx="170" cy="130" r="2" fill="currentColor" opacity="0.15" />
      <circle cx="55" cy="160" r="1" fill="currentColor" opacity="0.1" />
      <circle cx="145" cy="160" r="1.5" fill="currentColor" opacity="0.12" />
      {/* Ground line */}
      <path d="M50 170 Q100 165 150 170" stroke="currentColor" strokeWidth="1" opacity="0.1" strokeLinecap="round" />
    </svg>
  );
}
