interface EmptyWishlistIllustrationProps {
  className?: string;
}

export function EmptyWishlistIllustration({ className = "w-48 h-48" }: EmptyWishlistIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* Magnifying glass */}
      <circle cx="90" cy="90" r="35" fill="none" stroke="#2A3140" strokeWidth="3" />
      <circle cx="90" cy="90" r="35" fill="#161A20" opacity="0.3" />
      <line x1="115" y1="115" x2="145" y2="145" stroke="#2A3140" strokeWidth="4" strokeLinecap="round" />

      {/* Glass reflection */}
      <path d="M70 70 Q75 68 80 72" fill="none" stroke="#4F5762" strokeWidth="1" opacity="0.5" />

      {/* Silhouette items inside glass */}
      {/* Card silhouette */}
      <rect x="72" y="75" width="12" height="18" rx="1" fill="#2A3140" opacity="0.6" />

      {/* Sneaker silhouette */}
      <path d="M92 95 L105 95 L108 92 L105 90 L100 92 L92 92 Z" fill="#2A3140" opacity="0.5" />

      {/* Circle (vinyl?) */}
      <circle cx="85" cy="100" r="5" fill="#2A3140" opacity="0.4" />

      {/* Star on top of magnifying glass */}
      <path
        d="M90 48 L92 54 L98 54 L93 58 L95 64 L90 60 L85 64 L87 58 L82 54 L88 54 Z"
        fill="#F5A623"
        opacity="0.7"
      />

      {/* Small question marks */}
      <text x="125" y="70" fontFamily="Sora, system-ui" fontWeight="600" fontSize="16" fill="#4F5762" opacity="0.4">?</text>
      <text x="60" y="55" fontFamily="Sora, system-ui" fontWeight="600" fontSize="12" fill="#4F5762" opacity="0.3">?</text>

      {/* Sparkles */}
      <circle cx="50" cy="85" r="1.5" fill="#F5A623" opacity="0.4" />
      <circle cx="135" cy="75" r="1" fill="#F0C070" opacity="0.3" />
    </svg>
  );
}
