interface CollectKitLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function CollectKitLogo({ className = "h-8", showWordmark = true }: CollectKitLogoProps) {
  return (
    <svg viewBox={showWordmark ? "0 0 180 40" : "0 0 40 40"} className={className} aria-hidden="true">
      {/* Display cabinet icon */}
      <rect x="4" y="4" width="32" height="32" rx="4" fill="none" stroke="#F5A623" strokeWidth="2" />
      {/* Shelves */}
      <line x1="4" y1="16" x2="36" y2="16" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="4" y1="28" x2="36" y2="28" stroke="#F5A623" strokeWidth="1.5" />
      {/* Items on shelves — card sleeve */}
      <rect x="8" y="7" width="6" height="7" rx="1" fill="none" stroke="#F0C070" strokeWidth="1" />
      <line x1="9" y1="11" x2="13" y2="11" stroke="#F0C070" strokeWidth="0.5" />
      {/* Vinyl record */}
      <circle cx="24" cy="10.5" r="3.5" fill="none" stroke="#F0C070" strokeWidth="1" />
      <circle cx="24" cy="10.5" r="1" fill="#F0C070" />
      {/* Toy figure */}
      <circle cx="12" cy="21" r="2" fill="none" stroke="#F0C070" strokeWidth="1" />
      <line x1="12" y1="23" x2="12" y2="26" stroke="#F0C070" strokeWidth="1" />
      {/* Sneaker silhouette */}
      <path d="M22 25 L28 25 L30 23 L28 22 L25 23 L22 23 Z" fill="none" stroke="#F0C070" strokeWidth="1" />
      {/* Book/comic */}
      <rect x="8" y="30" width="5" height="5" rx="0.5" fill="none" stroke="#F0C070" strokeWidth="1" />
      <line x1="10.5" y1="30" x2="10.5" y2="35" stroke="#F0C070" strokeWidth="0.5" />

      {showWordmark && (
        <>
          <text x="46" y="21" fontFamily="Sora, system-ui" fontWeight="700" fontSize="16" fill="#F5F2EC">
            Collect
          </text>
          <text x="113" y="21" fontFamily="Sora, system-ui" fontWeight="700" fontSize="16" fill="#F5A623">
            Kit
          </text>
          <text x="46" y="33" fontFamily="DM Sans, system-ui" fontWeight="400" fontSize="8" fill="#8B929E">
            Your collection. One place.
          </text>
        </>
      )}
    </svg>
  );
}
