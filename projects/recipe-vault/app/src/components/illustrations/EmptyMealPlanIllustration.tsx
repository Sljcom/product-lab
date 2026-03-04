interface EmptyMealPlanIllustrationProps {
  className?: string;
}

export function EmptyMealPlanIllustration({ className = 'w-48 h-48' }: EmptyMealPlanIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Calendar base */}
      <rect x="35" y="50" width="130" height="110" rx="8" fill="#FFFFFF" stroke="#E8E6DF" strokeWidth="1.5" />
      {/* Calendar header */}
      <rect x="35" y="50" width="130" height="28" rx="8" fill="#FFF7ED" />
      <rect x="35" y="70" width="130" height="8" fill="#FFF7ED" />
      {/* Calendar rings */}
      <rect x="60" y="44" width="4" height="16" rx="2" fill="#C2410C" />
      <rect x="100" y="44" width="4" height="16" rx="2" fill="#C2410C" />
      <rect x="140" y="44" width="4" height="16" rx="2" fill="#C2410C" />
      {/* Day labels */}
      <text x="52" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">M</text>
      <text x="72" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">T</text>
      <text x="91" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">W</text>
      <text x="110" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">T</text>
      <text x="130" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">F</text>
      <text x="148" y="68" fontSize="7" fill="#78716C" fontFamily="sans-serif">S</text>
      {/* Grid cells - dashed empty */}
      {[0, 1, 2].map((row) =>
        [0, 1, 2, 3, 4, 5].map((col) => (
          <rect
            key={`${row}-${col}`}
            x={46 + col * 20}
            y={82 + row * 22}
            width="16"
            height="18"
            rx="2"
            fill="none"
            stroke="#E8E6DF"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        ))
      )}
      {/* Fork and knife decoration */}
      <g transform="translate(88, 138) rotate(-15)">
        {/* Fork */}
        <line x1="-12" y1="-8" x2="-12" y2="20" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
        <line x1="-15" y1="-8" x2="-15" y2="-2" stroke="#A8A29E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-12" y1="-8" x2="-12" y2="-2" stroke="#A8A29E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="-9" y1="-8" x2="-9" y2="-2" stroke="#A8A29E" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <g transform="translate(112, 138) rotate(15)">
        {/* Knife */}
        <line x1="12" y1="-8" x2="12" y2="20" stroke="#A8A29E" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 -8 Q16 -4, 14 4 L12 4Z" fill="#A8A29E" opacity="0.5" />
      </g>
      {/* Accent dot */}
      <circle cx="100" cy="100" r="3" fill="#C2410C" opacity="0.3" />
    </svg>
  );
}
