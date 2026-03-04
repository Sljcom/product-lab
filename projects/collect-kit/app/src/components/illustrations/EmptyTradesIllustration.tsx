interface EmptyTradesIllustrationProps {
  className?: string;
}

export function EmptyTradesIllustration({ className = "w-48 h-48" }: EmptyTradesIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      {/* Left hand */}
      <path
        d="M40 120 Q45 100 60 95 L70 95 Q75 90 80 95 L80 105 Q75 108 70 108 L60 108 Q50 110 45 120 Z"
        fill="none"
        stroke="#F0C070"
        strokeWidth="1.5"
      />
      {/* Left arm */}
      <path d="M40 120 L20 135" stroke="#F0C070" strokeWidth="1.5" strokeLinecap="round" />

      {/* Right hand */}
      <path
        d="M160 120 Q155 100 140 95 L130 95 Q125 90 120 95 L120 105 Q125 108 130 108 L140 108 Q150 110 155 120 Z"
        fill="none"
        stroke="#F0C070"
        strokeWidth="1.5"
      />
      {/* Right arm */}
      <path d="M160 120 L180 135" stroke="#F0C070" strokeWidth="1.5" strokeLinecap="round" />

      {/* Floating items between hands */}
      {/* Card */}
      <rect x="88" y="70" width="14" height="20" rx="1.5" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.6">
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-3;0,0" dur="3s" repeatCount="indefinite" />
      </rect>

      {/* Vinyl */}
      <circle cx="110" cy="85" r="8" fill="none" stroke="#F5A623" strokeWidth="1" opacity="0.4">
        <animateTransform attributeName="transform" type="translate" values="0,0;0,-2;0,0" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="110" cy="85" r="2" fill="#F5A623" opacity="0.3" />

      {/* Arrows indicating trade */}
      <path d="M75 100 L85 100" stroke="#8B929E" strokeWidth="1.5" strokeLinecap="round" markerEnd="url(#arrowRight)" />
      <path d="M125 105 L115 105" stroke="#8B929E" strokeWidth="1.5" strokeLinecap="round" markerEnd="url(#arrowLeft)" />

      <defs>
        <marker id="arrowRight" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6" fill="none" stroke="#8B929E" strokeWidth="1" />
        </marker>
        <marker id="arrowLeft" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto">
          <path d="M6 0 L0 3 L6 6" fill="none" stroke="#8B929E" strokeWidth="1" />
        </marker>
      </defs>

      {/* Sparkle decorations */}
      <circle cx="95" cy="60" r="1.5" fill="#F5A623" opacity="0.5" />
      <circle cx="115" cy="65" r="1" fill="#F0C070" opacity="0.4" />
      <circle cx="100" cy="55" r="1" fill="#F5A623" opacity="0.3" />
    </svg>
  );
}
