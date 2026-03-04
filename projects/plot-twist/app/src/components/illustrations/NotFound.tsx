interface NotFoundProps {
  className?: string;
}

function NotFound({ className = "w-48 h-48" }: NotFoundProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" role="img" aria-label="Page not found — a book with blank pages and a question mark">
      {/* Book */}
      <rect x="50" y="60" width="100" height="80" rx="4" fill="#1E1B2E" stroke="#A3A0B8" strokeWidth="1.5" />
      <line x1="100" y1="60" x2="100" y2="140" stroke="#A3A0B8" strokeWidth="1" opacity="0.3" />

      {/* Blank pages - lines */}
      <rect x="60" y="75" width="30" height="3" rx="1.5" fill="#2D2A40" />
      <rect x="60" y="85" width="25" height="3" rx="1.5" fill="#2D2A40" />
      <rect x="60" y="95" width="28" height="3" rx="1.5" fill="#2D2A40" />
      <rect x="110" y="75" width="30" height="3" rx="1.5" fill="#2D2A40" />
      <rect x="110" y="85" width="25" height="3" rx="1.5" fill="#2D2A40" />

      {/* Floating question mark */}
      <text x="100" y="45" textAnchor="middle" fill="#7C3AED" fontSize="32" fontWeight="bold" fontFamily="sans-serif" opacity="0.7">?</text>

      {/* Small sparkles around the ? */}
      <circle cx="75" cy="30" r="2" fill="#EC4899" opacity="0.4" />
      <circle cx="125" cy="25" r="1.5" fill="#F97316" opacity="0.4" />
      <circle cx="130" cy="45" r="2" fill="#7C3AED" opacity="0.3" />

      {/* Text below */}
      <text x="100" y="170" textAnchor="middle" fill="#A3A0B8" fontSize="13" fontFamily="sans-serif">Plot not found</text>
    </svg>
  );
}

export default NotFound;
