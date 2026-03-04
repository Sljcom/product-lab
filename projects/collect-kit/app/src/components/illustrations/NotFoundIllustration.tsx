interface NotFoundIllustrationProps {
  className?: string;
}

export function NotFoundIllustration({ className = "w-48 h-48" }: NotFoundIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* Shelf */}
      <rect x="30" y="120" width="140" height="6" rx="2" fill="#2A3140" />
      <rect x="30" y="126" width="6" height="30" fill="#2A3140" />
      <rect x="164" y="126" width="6" height="30" fill="#2A3140" />

      {/* Items sitting on shelf */}
      <rect x="50" y="94" width="18" height="26" rx="2" fill="none" stroke="#4F5762" strokeWidth="1.5" />
      <circle cx="100" cy="107" r="13" fill="none" stroke="#4F5762" strokeWidth="1.5" />
      <circle cx="100" cy="107" r="4" fill="#4F5762" opacity="0.3" />
      <rect x="130" y="96" width="16" height="24" rx="2" fill="none" stroke="#4F5762" strokeWidth="1.5" />

      {/* Card slipping off the edge */}
      <g transform="rotate(25, 170, 115)">
        <rect x="160" y="100" width="16" height="24" rx="2" fill="none" stroke="#F5A623" strokeWidth="1.5" />
        <line x1="163" y1="108" x2="173" y2="108" stroke="#F5A623" strokeWidth="0.5" opacity="0.5" />
        <line x1="163" y1="111" x2="170" y2="111" stroke="#F5A623" strokeWidth="0.5" opacity="0.5" />
      </g>

      {/* Motion lines showing it falling */}
      <line x1="175" y1="115" x2="178" y2="122" stroke="#F5A623" strokeWidth="1" opacity="0.4" />
      <line x1="180" y1="112" x2="182" y2="118" stroke="#F5A623" strokeWidth="1" opacity="0.3" />

      {/* 404 text */}
      <text x="100" y="70" textAnchor="middle" fontFamily="Sora, system-ui" fontWeight="700" fontSize="32" fill="#2A3140">
        404
      </text>

      {/* Sparkle */}
      <circle cx="45" cy="88" r="1.5" fill="#F5A623" opacity="0.4" />
      <circle cx="155" cy="85" r="1" fill="#F0C070" opacity="0.3" />
    </svg>
  );
}
