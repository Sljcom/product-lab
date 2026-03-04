interface EmptyCollectionIllustrationProps {
  className?: string;
}

export function EmptyCollectionIllustration({ className = "w-48 h-48" }: EmptyCollectionIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* Glass display case */}
      <rect x="40" y="50" width="120" height="100" rx="6" fill="none" stroke="#2A3140" strokeWidth="2" />
      <rect x="40" y="50" width="120" height="100" rx="6" fill="#161A20" opacity="0.5" />

      {/* Glass reflection lines */}
      <line x1="50" y1="55" x2="55" y2="70" stroke="#2A3140" strokeWidth="1" opacity="0.5" />
      <line x1="60" y1="55" x2="65" y2="70" stroke="#2A3140" strokeWidth="1" opacity="0.3" />

      {/* Shelves */}
      <line x1="40" y1="95" x2="160" y2="95" stroke="#2A3140" strokeWidth="1.5" />
      <line x1="40" y1="130" x2="160" y2="130" stroke="#2A3140" strokeWidth="1.5" />

      {/* Empty shelf glow (amber) */}
      <ellipse cx="100" cy="150" rx="40" ry="3" fill="#F5A623" opacity="0.1" />
      <ellipse cx="100" cy="95" rx="40" ry="3" fill="#F5A623" opacity="0.05" />

      {/* Dashed outlines of where items would go */}
      <rect x="55" y="60" width="20" height="28" rx="2" fill="none" stroke="#4F5762" strokeWidth="1" strokeDasharray="3 3" />
      <circle cx="100" cy="75" r="12" fill="none" stroke="#4F5762" strokeWidth="1" strokeDasharray="3 3" />
      <rect x="125" y="62" width="20" height="26" rx="2" fill="none" stroke="#4F5762" strokeWidth="1" strokeDasharray="3 3" />

      {/* Plus icon in center shelf */}
      <circle cx="100" cy="112" r="10" fill="none" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="100" y1="107" x2="100" y2="117" stroke="#F5A623" strokeWidth="1.5" />
      <line x1="95" y1="112" x2="105" y2="112" stroke="#F5A623" strokeWidth="1.5" />

      {/* Sparkles */}
      <circle cx="60" cy="45" r="1.5" fill="#F5A623" opacity="0.6" />
      <circle cx="145" cy="42" r="1" fill="#F0C070" opacity="0.4" />
      <circle cx="155" cy="55" r="1.5" fill="#F5A623" opacity="0.3" />
    </svg>
  );
}
