export function EmptyMileage({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 180" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Road */}
      <path d="M0 140 Q140 120 280 140" stroke="#E8E8E8" strokeWidth="30" fill="none"/>
      {/* Road center dashes */}
      <path d="M20 138 L60 136" stroke="white" strokeWidth="3" strokeDasharray="20 15" strokeLinecap="round"/>
      <path d="M80 136 L140 134 L200 134 L260 136" stroke="white" strokeWidth="3" strokeDasharray="20 15" strokeLinecap="round"/>
      {/* Car body */}
      <rect x="95" y="90" width="90" height="36" rx="8" fill="#3D9A73"/>
      <rect x="108" y="78" width="64" height="22" rx="6" fill="#A8D5BC"/>
      {/* Windows */}
      <rect x="114" y="82" width="24" height="14" rx="3" fill="#DCF0E6"/>
      <rect x="142" y="82" width="24" height="14" rx="3" fill="#DCF0E6"/>
      {/* Wheels */}
      <circle cx="115" cy="128" r="12" fill="#1A1A1A"/>
      <circle cx="115" cy="128" r="6" fill="#9B9B9B"/>
      <circle cx="165" cy="128" r="12" fill="#1A1A1A"/>
      <circle cx="165" cy="128" r="6" fill="#9B9B9B"/>
      {/* Speed lines */}
      <path d="M70 105 L88 105" stroke="#DCF0E6" strokeWidth="3" strokeLinecap="round" opacity="0.7"/>
      <path d="M62 115 L80 115" stroke="#DCF0E6" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      {/* Map pin destination */}
      <path d="M230 50 C230 40 240 30 250 30 C260 30 270 40 270 50 C270 62 250 78 250 78 C250 78 230 62 230 50Z" fill="#E07B39"/>
      <circle cx="250" cy="50" r="8" fill="white"/>
      {/* Dotted path line */}
      <path d="M185 110 Q210 80 230 65" stroke="#E07B39" strokeWidth="2" strokeDasharray="6 4" strokeLinecap="round"/>
    </svg>
  );
}
