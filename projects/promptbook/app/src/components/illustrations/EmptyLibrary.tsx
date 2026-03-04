export function EmptyLibraryIllustration() {
  return (
    <svg
      width="160"
      height="140"
      viewBox="0 0 160 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Open book base */}
      <path
        d="M80 110 C80 110 20 100 20 60 L20 35 C20 35 50 42 80 55 C110 42 140 35 140 35 L140 60 C140 100 80 110 80 110Z"
        fill="#1C1A22"
        stroke="#2D2B36"
        strokeWidth="2"
      />
      {/* Left page */}
      <path
        d="M80 55 L80 108 C80 108 28 99 24 62 L24 40 C24 40 52 46 80 55Z"
        fill="#2D2B36"
      />
      {/* Right page */}
      <path
        d="M80 55 L80 108 C80 108 132 99 136 62 L136 40 C136 40 108 46 80 55Z"
        fill="#2D2B36"
      />
      {/* Page lines left */}
      <path d="M35 60 L72 67" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M35 70 L72 76" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M35 80 L72 85" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      {/* Page lines right */}
      <path d="M125 60 L88 67" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M125 70 L88 76" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M125 80 L88 85" stroke="#3D3B48" strokeWidth="1.5" strokeLinecap="round" />
      {/* Spine */}
      <line x1="80" y1="55" x2="80" y2="108" stroke="#8B5CF6" strokeWidth="2" strokeLinecap="round" />
      {/* Sparkle 1 */}
      <path d="M115 22 L116.5 18 L118 22 L122 23.5 L118 25 L116.5 29 L115 25 L111 23.5Z" fill="#8B5CF6" opacity="0.8" />
      {/* Sparkle 2 */}
      <path d="M48 18 L49 15 L50 18 L53 19 L50 20 L49 23 L48 20 L45 19Z" fill="#C4B5FD" opacity="0.6" />
      {/* Small terminal prompt on right page */}
      <text x="95" y="55" fontFamily="monospace" fontSize="10" fill="#8B5CF6" opacity="0.7">{">"}_</text>
    </svg>
  );
}

export function NoSearchResultsIllustration() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Magnifying glass circle */}
      <circle cx="50" cy="50" r="30" fill="#1C1A22" stroke="#2D2B36" strokeWidth="3" />
      {/* Empty page inside */}
      <rect x="36" y="36" width="28" height="28" rx="4" fill="#2D2B36" />
      <path d="M41 46 L59 46" stroke="#3D3B48" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 52 L53 52" stroke="#3D3B48" strokeWidth="2" strokeLinecap="round" />
      {/* Handle */}
      <path
        d="M73 73 L90 90"
        stroke="#8B5CF6"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* X mark */}
      <path d="M44 44 L56 56" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <path d="M56 44 L44 56" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

export function NotFoundIllustration() {
  return (
    <svg
      width="200"
      height="160"
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Floating prompt card */}
      <rect x="40" y="30" width="120" height="90" rx="12" fill="#1C1A22" stroke="#2D2B36" strokeWidth="2" />
      {/* Card header */}
      <rect x="40" y="30" width="120" height="36" rx="12" fill="#2D2B36" />
      <rect x="40" y="54" width="120" height="12" fill="#2D2B36" />
      {/* 404 text */}
      <text x="100" y="58" textAnchor="middle" fontFamily="system-ui" fontSize="22" fontWeight="bold" fill="#8B5CF6">404</text>
      {/* Card body lines */}
      <path d="M56 90 L144 90" stroke="#2D2B36" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 102 L120 102" stroke="#2D2B36" strokeWidth="2" strokeLinecap="round" />
      {/* Copy button placeholder */}
      <rect x="132" y="84" width="24" height="18" rx="6" fill="#8B5CF6" opacity="0.3" />
      {/* Floating effect shadow */}
      <ellipse cx="100" cy="138" rx="45" ry="8" fill="#8B5CF6" opacity="0.08" />
    </svg>
  );
}
