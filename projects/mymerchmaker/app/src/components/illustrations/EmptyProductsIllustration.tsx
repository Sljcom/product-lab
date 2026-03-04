interface EmptyProductsIllustrationProps {
  className?: string;
}

export function EmptyProductsIllustration({ className }: EmptyProductsIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background shelf */}
      <rect x="30" y="120" width="140" height="6" rx="3" fill="#E5E7EB" />
      <rect x="40" y="126" width="4" height="20" rx="2" fill="#D1D5DB" />
      <rect x="156" y="126" width="4" height="20" rx="2" fill="#D1D5DB" />

      {/* Empty product placeholder 1 - T-shirt outline */}
      <g opacity="0.4">
        <rect x="42" y="58" width="50" height="58" rx="8" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 3" />
        <path
          d="M55 70L60 65H72L77 70L73 74V90H59V74L55 70Z"
          stroke="#9CA3AF"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Empty product placeholder 2 - Mug outline */}
      <g opacity="0.3">
        <rect x="108" y="68" width="50" height="48" rx="8" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1.5" strokeDasharray="4 3" />
        <path
          d="M122 82H140V98C140 100.2 138.2 102 136 102H126C123.8 102 122 100.2 122 98V82Z"
          stroke="#9CA3AF"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M140 86H144C146.2 86 148 87.8 148 90V92C148 94.2 146.2 96 144 96H140"
          stroke="#9CA3AF"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Search magnifying glass */}
      <circle cx="100" cy="42" r="16" stroke="#3B82F6" strokeWidth="2" opacity="0.6" />
      <line x1="111.5" y1="53.5" x2="120" y2="62" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />

      {/* Question mark in search */}
      <text x="100" y="48" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#93C5FD" fontFamily="system-ui">?</text>

      {/* Sparkle decorations */}
      <g opacity="0.5">
        <path d="M35 40L37 36L39 40L37 44Z" fill="#D946EF" />
        <path d="M165 50L167 46L169 50L167 54Z" fill="#3B82F6" />
        <circle cx="155" cy="35" r="2" fill="#F59E0B" opacity="0.6" />
        <circle cx="48" cy="48" r="1.5" fill="#D946EF" opacity="0.5" />
      </g>
    </svg>
  );
}
