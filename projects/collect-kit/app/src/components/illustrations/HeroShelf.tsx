interface HeroShelfProps {
  className?: string;
}

export function HeroShelf({ className = "w-full max-w-lg" }: HeroShelfProps) {
  return (
    <svg viewBox="0 0 400 180" className={className} aria-hidden="true">
      {/* Shelf background */}
      <rect x="20" y="20" width="360" height="140" rx="8" fill="#161A20" stroke="#2A3140" strokeWidth="1" />

      {/* Shelves */}
      <line x1="20" y1="75" x2="380" y2="75" stroke="#2A3140" strokeWidth="1.5" />
      <line x1="20" y1="130" x2="380" y2="130" stroke="#2A3140" strokeWidth="1.5" />

      {/* Amber glow under shelves */}
      <ellipse cx="200" cy="75" rx="150" ry="4" fill="#F5A623" opacity="0.08" />
      <ellipse cx="200" cy="130" rx="150" ry="4" fill="#F5A623" opacity="0.08" />
      <ellipse cx="200" cy="160" rx="150" ry="4" fill="#F5A623" opacity="0.1" />

      {/* Top shelf items */}
      {/* Trading card */}
      <rect x="45" y="30" width="28" height="40" rx="3" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <rect x="49" y="34" width="20" height="14" rx="1" fill="#F5A623" opacity="0.15" />
      <line x1="49" y1="54" x2="69" y2="54" stroke="#F0C070" strokeWidth="0.7" opacity="0.5" />
      <line x1="49" y1="58" x2="65" y2="58" stroke="#F0C070" strokeWidth="0.7" opacity="0.3" />

      {/* Vinyl record */}
      <circle cx="120" cy="52" r="20" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <circle cx="120" cy="52" r="7" fill="none" stroke="#F0C070" strokeWidth="1" />
      <circle cx="120" cy="52" r="3" fill="#F5A623" opacity="0.4" />

      {/* Comic book */}
      <rect x="170" y="28" width="30" height="42" rx="2" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <path d="M175 35 L190 35 L195 40 L175 40 Z" fill="#F5A623" opacity="0.1" />
      <text x="185" y="55" textAnchor="middle" fontFamily="Sora" fontWeight="700" fontSize="8" fill="#F0C070" opacity="0.5">
        #1
      </text>

      {/* Toy figure */}
      <circle cx="250" cy="40" r="6" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="250" y1="46" x2="250" y2="60" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="244" y1="52" x2="256" y2="52" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="250" y1="60" x2="244" y2="70" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="250" y1="60" x2="256" y2="70" stroke="#F5A623" strokeWidth="1.5" />

      {/* Sneaker */}
      <path d="M305 55 L340 55 L348 48 L340 44 L330 48 L315 48 L305 50 Z" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="310" y1="55" x2="315" y2="48" stroke="#F0C070" strokeWidth="0.7" opacity="0.4" />

      {/* Middle shelf items */}
      {/* Another card (graded slab) */}
      <rect x="55" y="82" width="25" height="40" rx="2" fill="none" stroke="#F0C070" strokeWidth="1" />
      <rect x="58" y="85" width="19" height="4" rx="1" fill="#34C785" opacity="0.3" />
      <rect x="59" y="93" width="17" height="22" rx="1" fill="#F5A623" opacity="0.08" />

      {/* Vinyl sleeve */}
      <rect x="110" y="80" width="38" height="38" rx="3" fill="none" stroke="#F0C070" strokeWidth="1" />
      <circle cx="129" cy="99" r="12" fill="none" stroke="#F5A623" strokeWidth="0.7" opacity="0.3" />

      {/* LEGO box */}
      <rect x="180" y="85" width="40" height="35" rx="2" fill="none" stroke="#F0C070" strokeWidth="1" />
      <rect x="184" y="89" width="32" height="18" rx="1" fill="#F5A623" opacity="0.06" />

      {/* Book */}
      <rect x="250" y="84" width="14" height="38" rx="1" fill="none" stroke="#F0C070" strokeWidth="1" />
      <line x1="257" y1="84" x2="257" y2="122" stroke="#F0C070" strokeWidth="0.5" opacity="0.3" />

      {/* Another sneaker box */}
      <rect x="295" y="88" width="50" height="32" rx="2" fill="none" stroke="#F0C070" strokeWidth="1" />
      <line x1="300" y1="104" x2="340" y2="104" stroke="#F0C070" strokeWidth="0.5" opacity="0.3" />

      {/* Bottom shelf items */}
      {/* Stack of cards */}
      <rect x="50" y="135" width="22" height="3" rx="1" fill="#2A3140" />
      <rect x="48" y="138" width="22" height="3" rx="1" fill="#2A3140" />
      <rect x="46" y="141" width="22" height="3" rx="1" fill="#2A3140" />

      {/* Gem */}
      <path d="M120 140 L130 135 L140 140 L130 155 Z" fill="none" stroke="#F0C070" strokeWidth="1" opacity="0.5" />

      {/* Small figurines */}
      <circle cx="190" cy="142" r="4" fill="none" stroke="#4F5762" strokeWidth="1" />
      <line x1="190" y1="146" x2="190" y2="155" stroke="#4F5762" strokeWidth="1" />

      <circle cx="210" cy="143" r="3" fill="none" stroke="#4F5762" strokeWidth="1" />
      <line x1="210" y1="146" x2="210" y2="153" stroke="#4F5762" strokeWidth="1" />

      {/* Sparkles */}
      <circle cx="350" cy="30" r="2" fill="#F5A623" opacity="0.6">
        <animate attributeName="opacity" values="0.6;0.2;0.6" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="35" cy="85" r="1.5" fill="#F0C070" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="365" cy="140" r="1.5" fill="#F5A623" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.15;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}
