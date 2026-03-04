interface LogoProps {
  className?: string;
  white?: boolean;
}

export default function Logo({ className, white = false }: LogoProps) {
  const primaryColor = white ? '#FFFFFF' : '#1B4FDB';
  const accentColor = white ? '#EBF0FF' : '#F5A623';
  const textColor = white ? '#FFFFFF' : '#1A2233';

  return (
    <svg
      className={className}
      viewBox="0 0 160 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="RentRadar"
    >
      {/* Icon mark: building with radar arcs */}
      <g>
        {/* Building silhouette */}
        <rect x="4" y="16" width="14" height="20" rx="1" fill={primaryColor} opacity="0.15" />
        <rect x="6" y="12" width="10" height="24" rx="1" fill={primaryColor} opacity="0.3" />
        <rect x="8" y="8" width="6" height="28" rx="1" fill={primaryColor} />
        {/* Radar arcs */}
        <path
          d="M18 28 Q24 22 18 16"
          stroke={accentColor}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.8"
        />
        <path
          d="M20 30 Q30 22 20 14"
          stroke={accentColor}
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
          opacity="0.5"
        />
        {/* Radar dot */}
        <circle cx="19" cy="22" r="1.5" fill={accentColor} />
      </g>

      {/* Wordmark: RentRadar */}
      <text
        x="36"
        y="26"
        fontFamily="DM Sans, system-ui, sans-serif"
        fontWeight="700"
        fontSize="18"
        fill={textColor}
        letterSpacing="-0.3"
      >
        RentRadar
      </text>
    </svg>
  );
}

export function LogoMark({ className, white = false }: LogoProps) {
  const primaryColor = white ? '#FFFFFF' : '#1B4FDB';
  const accentColor = white ? '#EBF0FF' : '#F5A623';

  return (
    <svg
      className={className}
      viewBox="0 0 32 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="RentRadar"
    >
      <rect x="2" y="10" width="6" height="24" rx="1" fill={primaryColor} />
      <rect x="0" y="14" width="12" height="20" rx="1" fill={primaryColor} opacity="0.25" />
      <path d="M14 26 Q20 18 14 10" stroke={accentColor} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M18 28 Q28 18 18 8" stroke={accentColor} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.6" />
      <circle cx="15" cy="18" r="2" fill={accentColor} />
    </svg>
  );
}
