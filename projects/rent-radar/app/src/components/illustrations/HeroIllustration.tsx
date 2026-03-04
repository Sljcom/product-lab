export default function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Background circle */}
      <circle cx="200" cy="150" r="130" fill="#EBF0FF" opacity="0.6" />

      {/* Building */}
      <rect x="120" y="100" width="80" height="120" rx="4" fill="#1B4FDB" opacity="0.15" />
      <rect x="135" y="80" width="50" height="140" rx="4" fill="#1B4FDB" opacity="0.25" />
      <rect x="148" y="60" width="24" height="160" rx="3" fill="#1B4FDB" />

      {/* Building windows */}
      <rect x="154" y="80" width="6" height="8" rx="1" fill="white" opacity="0.8" />
      <rect x="164" y="80" width="6" height="8" rx="1" fill="white" opacity="0.8" />
      <rect x="154" y="98" width="6" height="8" rx="1" fill="white" opacity="0.8" />
      <rect x="164" y="98" width="6" height="8" rx="1" fill="white" opacity="0.6" />
      <rect x="154" y="116" width="6" height="8" rx="1" fill="white" opacity="0.8" />
      <rect x="164" y="116" width="6" height="8" rx="1" fill="white" opacity="0.4" />

      {/* Door */}
      <rect x="157" y="186" width="14" height="20" rx="2" fill="white" opacity="0.6" />

      {/* Radar arcs */}
      <path d="M180 160 Q210 120 200 90" stroke="#F5A623" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.8" />
      <path d="M183 165 Q225 118 210 80" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M186 170 Q240 115 220 70" stroke="#F5A623" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.3" />

      {/* Magnifying glass person */}
      <circle cx="270" cy="100" r="28" fill="white" stroke="#1B4FDB" strokeWidth="3" />
      <circle cx="270" cy="100" r="18" fill="#EBF0FF" />
      {/* Star in magnifying glass */}
      <path d="M270 88 L272.5 94.5 L279.5 94.5 L274 98.5 L276.5 105 L270 101 L263.5 105 L266 98.5 L260.5 94.5 L267.5 94.5 Z" fill="#F5A623" />
      {/* Handle */}
      <line x1="291" y1="121" x2="308" y2="138" stroke="#1B4FDB" strokeWidth="4" strokeLinecap="round" />

      {/* Rating stars below building */}
      <g transform="translate(140, 226)">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${8 + i * 18} 0 L${10 + i * 18} 5.5 L${16 + i * 18} 5.5 L${11.5 + i * 18} 8.5 L${13.5 + i * 18} 14 L${8 + i * 18} 11 L${2.5 + i * 18} 14 L${4.5 + i * 18} 8.5 L${0 + i * 18} 5.5 L${6 + i * 18} 5.5 Z`}
            fill={i < 4 ? '#F5A623' : '#E2E6EC'}
          />
        ))}
      </g>

      {/* Verified badge */}
      <circle cx="240" cy="60" r="14" fill="#16A34A" />
      <path d="M233 60 L238 65 L247 54" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
