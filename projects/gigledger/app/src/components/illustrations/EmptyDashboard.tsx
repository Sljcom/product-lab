export function EmptyDashboard({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Background desk */}
      <rect x="20" y="150" width="240" height="8" rx="4" fill="#E8E8E8"/>
      {/* Ledger book */}
      <rect x="80" y="80" width="120" height="75" rx="6" fill="#1E5C41"/>
      <rect x="88" y="80" width="112" height="75" rx="4" fill="#F5F5F5"/>
      {/* Lines */}
      <rect x="100" y="100" width="68" height="5" rx="2.5" fill="#DCF0E6"/>
      <rect x="100" y="112" width="68" height="5" rx="2.5" fill="#DCF0E6"/>
      <rect x="100" y="124" width="44" height="5" rx="2.5" fill="#DCF0E6"/>
      {/* Trend arrow going up */}
      <path d="M100 140 L118 126 L128 132 L148 118" stroke="#3D9A73" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="148" cy="118" r="4" fill="#3D9A73"/>
      {/* Person silhouette */}
      <circle cx="60" cy="68" r="14" fill="#A8D5BC"/>
      <rect x="46" y="82" width="28" height="30" rx="8" fill="#3D9A73"/>
      {/* Person arm pointing */}
      <path d="M74 92 L96 88" stroke="#3D9A73" strokeWidth="4" strokeLinecap="round"/>
      {/* Dollar coin */}
      <circle cx="200" cy="65" r="16" fill="#FAD5B5"/>
      <circle cx="200" cy="65" r="12" fill="#E07B39"/>
      <text x="200" y="70" textAnchor="middle" fill="white" fontSize="14" fontWeight="700" fontFamily="sans-serif">$</text>
      {/* Stars/sparkles */}
      <circle cx="230" cy="40" r="3" fill="#3D9A73" opacity="0.6"/>
      <circle cx="50" cy="45" r="2" fill="#E07B39" opacity="0.5"/>
      <circle cx="240" cy="100" r="2.5" fill="#3D9A73" opacity="0.4"/>
    </svg>
  );
}
