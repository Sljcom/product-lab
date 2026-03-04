interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "h-9", showText = true }: LogoProps) {
  return (
    <svg
      viewBox="0 0 180 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="FarmStack"
    >
      {/* Wheat stalk integrated into F */}
      <g>
        {/* F vertical bar */}
        <rect x="4" y="6" width="5" height="28" rx="2" fill="#3d9b40" />
        {/* F top arm */}
        <rect x="4" y="6" width="14" height="5" rx="2" fill="#3d9b40" />
        {/* F middle arm */}
        <rect x="4" y="17" width="11" height="4" rx="2" fill="#3d9b40" />

        {/* Wheat grain on top of F */}
        <ellipse cx="14" cy="4" rx="3" ry="4" fill="#f5a623" />
        <ellipse cx="18" cy="5" rx="2.5" ry="3.5" fill="#f5a623" />
        <ellipse cx="10" cy="4" rx="2.5" ry="3.5" fill="#e08e0b" />
        {/* Wheat stem */}
        <line x1="14" y1="4" x2="14" y2="10" stroke="#3d9b40" strokeWidth="1.5" />
      </g>

      {/* "armStack" text — using SVG text for crisp rendering */}
      {showText && (
        <>
          <text
            x="24"
            y="28"
            fontFamily="Nunito, system-ui, sans-serif"
            fontWeight="800"
            fontSize="22"
            fill="#3d9b40"
          >
            arm
          </text>
          <text
            x="68"
            y="28"
            fontFamily="Nunito, system-ui, sans-serif"
            fontWeight="800"
            fontSize="22"
            fill="#8b6347"
          >
            Stack
          </text>
        </>
      )}
    </svg>
  );
}
