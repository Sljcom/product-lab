function NotFound() {
  return (
    <svg
      viewBox="0 0 300 220"
      className="w-64 h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="404 - page not found illustration"
    >
      {/* Ground / path */}
      <path d="M30 180 Q150 170 270 180 L270 200 Q150 195 30 200 Z" fill="#E8D5B7" />

      {/* Winding path */}
      <path d="M150 180 Q160 160 145 140 Q130 120 155 100"
        stroke="#D97706" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 4" fill="none" />

      {/* Signpost */}
      <rect x="147" y="80" width="6" height="95" rx="2" fill="#92400E" />
      {/* Sign boards */}
      <rect x="155" y="88" width="80" height="24" rx="4" fill="#FAF0D0" stroke="#E8D5B7" strokeWidth="1.5" />
      <rect x="155" y="118" width="70" height="24" rx="4" fill="#FAF0D0" stroke="#E8D5B7" strokeWidth="1.5" />
      <text x="196" y="105" fontSize="10" fill="#6B4226" textAnchor="middle" fontFamily="Georgia, serif">Home →</text>
      <text x="191" y="135" fontSize="10" fill="#6B4226" textAnchor="middle" fontFamily="Georgia, serif">Stories →</text>

      {/* X marks (wrong paths) */}
      <text x="90" y="120" fontSize="20" fill="#C2185B" textAnchor="middle" opacity="0.6">✕</text>
      <text x="250" y="140" fontSize="16" fill="#C2185B" textAnchor="middle" opacity="0.6">✕</text>

      {/* Lost traveler (tiny person silhouette) */}
      <circle cx="50" cy="168" r="8" fill="#2D6A4F" opacity="0.7" />
      <rect x="44" y="176" width="12" height="18" rx="3" fill="#2D6A4F" opacity="0.7" />

      {/* Question marks floating */}
      <text x="65" y="150" fontSize="14" fill="#D97706" textAnchor="middle" opacity="0.7" fontFamily="Georgia">?</text>
      <text x="72" y="135" fontSize="10" fill="#D97706" textAnchor="middle" opacity="0.5" fontFamily="Georgia">?</text>
    </svg>
  );
}

export default NotFound;
