export default function NotFound({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="150" cy="120" r="100" fill="#EBF0FF" opacity="0.4" />
      {/* Building under construction */}
      <rect x="100" y="80" width="100" height="120" rx="3" fill="#F0F2F5" stroke="#E2E6EC" strokeWidth="2" />
      {/* Scaffolding poles */}
      <rect x="88" y="60" width="8" height="160" rx="2" fill="#1B4FDB" opacity="0.4" />
      <rect x="204" y="60" width="8" height="160" rx="2" fill="#1B4FDB" opacity="0.4" />
      {/* Scaffolding planks */}
      <rect x="88" y="60" width="124" height="10" rx="2" fill="#F5A623" opacity="0.7" />
      <rect x="88" y="115" width="124" height="10" rx="2" fill="#F5A623" opacity="0.7" />
      {/* Windows - some missing / broken */}
      <rect x="116" y="98" width="20" height="14" rx="2" fill="#EBF0FF" stroke="#E2E6EC" strokeWidth="1" />
      <rect x="164" y="98" width="20" height="14" rx="2" fill="#EBF0FF" stroke="#E2E6EC" strokeWidth="1" />
      {/* Broken window */}
      <rect x="116" y="136" width="20" height="14" rx="2" fill="#EBF0FF" stroke="#E2E6EC" strokeWidth="1" />
      <line x1="116" y1="136" x2="136" y2="150" stroke="#DC2626" strokeWidth="1.5" opacity="0.6" />
      <line x1="126" y1="136" x2="116" y2="146" stroke="#DC2626" strokeWidth="1.5" opacity="0.6" />
      {/* Door */}
      <rect x="138" y="166" width="24" height="34" rx="2" fill="#E2E6EC" />
      {/* 404 text hint */}
      <rect x="108" y="30" width="84" height="24" rx="4" fill="#1B4FDB" />
      <text x="150" y="47" textAnchor="middle" fontFamily="DM Sans, system-ui" fontWeight="700" fontSize="14" fill="white">404</text>
      {/* Ground */}
      <line x1="70" y1="200" x2="230" y2="200" stroke="#E2E6EC" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
