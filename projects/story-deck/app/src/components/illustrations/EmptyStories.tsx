function EmptyStories() {
  return (
    <svg
      viewBox="0 0 300 220"
      className="w-64 h-auto"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Empty bookshelf waiting for your first story"
    >
      {/* Bookshelf */}
      <rect x="20" y="160" width="260" height="8" rx="2" fill="#E8D5B7" />
      <rect x="20" y="80" width="260" height="6" rx="2" fill="#E8D5B7" />
      <rect x="20" y="76" width="8" height="96" rx="2" fill="#E8D5B7" />
      <rect x="272" y="76" width="8" height="96" rx="2" fill="#E8D5B7" />

      {/* Candle on shelf */}
      <rect x="230" y="130" width="14" height="30" rx="2" fill="#FAF0D0" stroke="#E8D5B7" strokeWidth="1" />
      <path d="M237 130 Q239 122 237 115 Q235 122 237 130" fill="#D97706" />
      <ellipse cx="237" cy="120" rx="4" ry="6" fill="#FDE68A" opacity="0.6" />

      {/* Decorative small books on lower shelf */}
      <rect x="35" y="100" width="16" height="60" rx="1" fill="#2D6A4F" opacity="0.6" />
      <rect x="53" y="105" width="12" height="55" rx="1" fill="#D97706" opacity="0.6" />
      <rect x="67" y="108" width="18" height="52" rx="1" fill="#92400E" opacity="0.6" />
      <rect x="87" y="102" width="14" height="58" rx="1" fill="#1E3A5F" opacity="0.6" />

      {/* Empty space with gentle question mark */}
      <text x="175" y="145" fontSize="40" fill="#E8D5B7" textAnchor="middle" fontFamily="Georgia, serif">
        ?
      </text>

      {/* Decorative vine / swirl */}
      <path d="M140 190 Q160 185 180 190 Q200 195 215 188"
        stroke="#2D6A4F" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.5" />
      <circle cx="180" cy="187" r="3" fill="#2D6A4F" opacity="0.4" />
      <circle cx="205" cy="183" r="2" fill="#D97706" opacity="0.4" />
    </svg>
  );
}

export default EmptyStories;
