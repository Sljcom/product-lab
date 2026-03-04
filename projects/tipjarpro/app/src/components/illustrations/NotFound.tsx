export default function NotFound({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Page not found illustration"
    >
      {/* Broken jar pieces */}
      {/* Main jar body (cracked) */}
      <path d="M80 170 L85 120 L155 120 L160 170 Z" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />
      <path d="M82 145 L100 135 L95 160" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Crack lines */}
      <path d="M100 135 L110 150 L115 130" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      {/* Jar top (detached, tilted) */}
      <rect
        x="78" y="112" width="60" height="14" rx="7"
        fill="#CBD5E1"
        transform="rotate(-8 78 112)"
      />
      {/* Jar neck */}
      <rect x="90" y="108" width="40" height="16" rx="4" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="2" />
      {/* Flying piece */}
      <path d="M150 100 L165 90 L170 105 Z" fill="#E2E8F0" stroke="#CBD5E1" strokeWidth="1.5" />
      {/* Sparkle/break effects */}
      <path d="M165 80 L168 75 M165 75 L168 80" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M175 95 L178 90 M175 90 L178 95" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
      {/* 404 text */}
      <text x="120" y="60" textAnchor="middle" fill="#CBD5E1" fontSize="36" fontWeight="800" fontFamily="system-ui">404</text>
      {/* Ground shadow */}
      <ellipse cx="120" cy="180" rx="60" ry="7" fill="#E2E8F0" />
    </svg>
  );
}
