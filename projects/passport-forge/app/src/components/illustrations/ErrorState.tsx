interface ErrorStateProps {
  className?: string;
}

function ErrorStateIllustration({ className }: ErrorStateProps) {
  return (
    <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Shield outline — represents protection/trust gone wrong */}
      <path
        d="M120 30L80 50V100C80 130 100 155 120 165C140 155 160 130 160 100V50L120 30Z"
        stroke="#1B4965"
        strokeWidth="2"
        fill="none"
        opacity="0.6"
      />

      {/* Inner shield glow */}
      <path
        d="M120 40L90 55V100C90 125 105 145 120 153C135 145 150 125 150 100V55L120 40Z"
        fill="#1B4965"
        opacity="0.04"
      />

      {/* Warning triangle inside shield */}
      <path
        d="M120 70L140 110H100L120 70Z"
        stroke="#CAA53D"
        strokeWidth="2"
        fill="none"
        opacity="0.8"
      />

      {/* Exclamation mark inside triangle */}
      <line x1="120" y1="82" x2="120" y2="98" stroke="#CAA53D" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      <circle cx="120" cy="104" r="1.5" fill="#CAA53D" opacity="0.8" />

      {/* Wrench on the left */}
      <g transform="translate(35, 85) rotate(-30, 20, 20)" opacity="0.35">
        <rect x="8" y="18" width="6" height="30" rx="2" fill="#62B6CB" />
        <path
          d="M4 8C4 3 8 0 14 0C20 0 24 3 24 8C24 12 21 15 18 16V18H10V16C7 15 4 12 4 8Z"
          stroke="#62B6CB"
          strokeWidth="1.5"
          fill="none"
        />
        <rect x="10" y="6" width="8" height="6" rx="1" fill="#62B6CB" opacity="0.3" />
      </g>

      {/* Gear on the right */}
      <g transform="translate(180, 75)" opacity="0.3">
        <circle cx="15" cy="15" r="8" stroke="#62B6CB" strokeWidth="1.5" fill="none" />
        <circle cx="15" cy="15" r="3" fill="#62B6CB" opacity="0.4" />
        {/* Gear teeth */}
        <rect x="13" y="0" width="4" height="6" rx="1" fill="#62B6CB" />
        <rect x="13" y="24" width="4" height="6" rx="1" fill="#62B6CB" />
        <rect x="0" y="13" width="6" height="4" rx="1" fill="#62B6CB" />
        <rect x="24" y="13" width="6" height="4" rx="1" fill="#62B6CB" />
      </g>

      {/* Scattered small sparks — reassembly in progress */}
      <circle cx="70" cy="60" r="2" fill="#CAA53D" opacity="0.4" />
      <circle cx="170" cy="55" r="2.5" fill="#CAA53D" opacity="0.3" />
      <circle cx="55" cy="130" r="1.5" fill="#62B6CB" opacity="0.35" />
      <circle cx="185" cy="125" r="2" fill="#62B6CB" opacity="0.3" />

      {/* Dashed repair lines connecting tools to shield */}
      <path d="M65 110L85 95" stroke="#62B6CB" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />
      <path d="M175 95L155 95" stroke="#62B6CB" strokeWidth="1" strokeDasharray="3 3" opacity="0.3" />

      {/* Subtle base line */}
      <line x1="80" y1="180" x2="160" y2="180" stroke="#1B4965" strokeWidth="1" strokeLinecap="round" opacity="0.15" />
    </svg>
  );
}

export default ErrorStateIllustration;
