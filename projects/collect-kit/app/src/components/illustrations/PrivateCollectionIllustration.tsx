interface PrivateCollectionIllustrationProps {
  className?: string;
}

export function PrivateCollectionIllustration({ className = "w-48 h-48" }: PrivateCollectionIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* Display case */}
      <rect x="50" y="60" width="100" height="90" rx="6" fill="#161A20" stroke="#2A3140" strokeWidth="2" />

      {/* Lock icon */}
      <rect x="85" y="100" width="30" height="24" rx="4" fill="#2A3140" stroke="#4F5762" strokeWidth="1.5" />
      <path d="M92 100 L92 90 Q92 82 100 82 Q108 82 108 90 L108 100" fill="none" stroke="#4F5762" strokeWidth="2" />
      <circle cx="100" cy="112" r="3" fill="#F5A623" />
      <line x1="100" y1="115" x2="100" y2="119" stroke="#F5A623" strokeWidth="2" strokeLinecap="round" />

      {/* Star above case */}
      <path
        d="M100 40 L103 48 L112 48 L105 53 L108 62 L100 57 L92 62 L95 53 L88 48 L97 48 Z"
        fill="#F5A623"
        opacity="0.6"
      />

      {/* Sparkles */}
      <circle cx="45" cy="75" r="1.5" fill="#F0C070" opacity="0.3" />
      <circle cx="160" cy="80" r="1" fill="#F5A623" opacity="0.4" />
      <circle cx="70" cy="50" r="1" fill="#F5A623" opacity="0.2" />
    </svg>
  );
}
