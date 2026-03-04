export function NotFound({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Ground */}
      <ellipse cx="140" cy="175" rx="100" ry="12" fill="#F5F5F5"/>
      {/* Person */}
      <circle cx="140" cy="80" r="20" fill="#A8D5BC"/>
      <rect x="122" y="100" width="36" height="44" rx="10" fill="#3D9A73"/>
      {/* Arms reaching */}
      <path d="M122 115 L98 108" stroke="#3D9A73" strokeWidth="5" strokeLinecap="round"/>
      <path d="M158 115 L182 108" stroke="#3D9A73" strokeWidth="5" strokeLinecap="round"/>
      {/* Legs */}
      <path d="M132 144 L128 168" stroke="#3D9A73" strokeWidth="5" strokeLinecap="round"/>
      <path d="M148 144 L152 168" stroke="#3D9A73" strokeWidth="5" strokeLinecap="round"/>
      {/* Giant empty map pin */}
      <path d="M200 40 C200 20 220 10 235 10 C250 10 270 20 270 40 C270 65 235 90 235 90 C235 90 200 65 200 40Z" fill="#FAD5B5" stroke="#E07B39" strokeWidth="2"/>
      <circle cx="235" cy="40" r="12" fill="#E07B39" opacity="0.3"/>
      <text x="235" y="45" textAnchor="middle" fill="#E07B39" fontSize="16" fontWeight="700" fontFamily="sans-serif">?</text>
      {/* 404 text */}
      <text x="52" y="50" fill="#E8E8E8" fontSize="60" fontWeight="900" fontFamily="sans-serif" opacity="0.8">404</text>
    </svg>
  );
}
