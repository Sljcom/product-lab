export function NotFoundBalloon() {
  return (
    <svg
      viewBox="0 0 240 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-48 h-48"
      aria-hidden="true"
    >
      {/* Balloon */}
      <ellipse cx="120" cy="90" rx="55" ry="70" fill="#F4623A" />
      <ellipse cx="100" cy="70" rx="20" ry="25" fill="#F7856A" opacity="0.5" />
      {/* Knot */}
      <path d="M113 158 Q120 168 127 158" stroke="#E0522A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* String */}
      <path d="M120 165 Q115 200 125 240" stroke="#D6D3D1" strokeWidth="1.5" strokeLinecap="round" />
      {/* Crumpled paper on ground */}
      <g transform="translate(60, 240)">
        <path d="M0 10 L15 0 L45 5 L60 0 L70 10 L60 20 L45 18 L15 22 Z" fill="#FDE8D8" stroke="#E7E5E4" strokeWidth="1" />
        <path d="M20 8 L35 5 L50 10" stroke="#E7E5E4" strokeWidth="0.5" />
      </g>
      {/* Confetti floating */}
      <rect x="55" y="20" width="10" height="5" rx="1.5" fill="#FCD34D" transform="rotate(25 60 22)" opacity="0.8" />
      <rect x="170" y="40" width="8" height="12" rx="1.5" fill="#7CAE8F" transform="rotate(-30 174 46)" opacity="0.7" />
      <circle cx="45" cy="100" r="4" fill="#F9A8C9" opacity="0.7" />
      <circle cx="185" cy="130" r="5" fill="#93C5FD" opacity="0.6" />
    </svg>
  );
}
