export function NotFoundIllustration() {
  return (
    <svg
      width="280"
      height="220"
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Large 404 text background */}
      <text x="40" y="140" fontFamily="serif" fontSize="110" fontWeight="bold" fill="#222338">
        404
      </text>

      {/* Notebook floating on 4 */}
      <rect x="42" y="50" width="60" height="72" rx="5" fill="#2A2C45" stroke="#383A58" strokeWidth="1.5" />
      <rect x="42" y="50" width="9" height="72" rx="3" fill="#222338" stroke="#383A58" strokeWidth="1" />
      <line x1="58" y1="72" x2="93" y2="72" stroke="#383A58" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="58" y1="82" x2="93" y2="82" stroke="#383A58" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="58" y1="92" x2="88" y2="92" stroke="#383A58" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="58" y1="102" x2="93" y2="102" stroke="#383A58" strokeWidth="1.2" strokeLinecap="round" />

      {/* Broken mic on the zero */}
      <circle cx="140" cy="86" r="26" fill="#2A2C45" stroke="#383A58" strokeWidth="1.5" />
      {/* Strikethrough mic */}
      <rect x="136" y="76" width="8" height="14" rx="4" fill="#4B5563" />
      <path d="M133 83 Q133 92 140 92 Q147 92 147 83" stroke="#4B5563" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="140" y1="92" x2="140" y2="97" stroke="#4B5563" strokeWidth="1.5" strokeLinecap="round" />
      {/* Strike line through mic */}
      <line x1="126" y1="73" x2="154" y2="101" stroke="#F87171" strokeWidth="2" strokeLinecap="round" opacity="0.7" />

      {/* Question mark floating */}
      <text x="220" y="100" fontFamily="serif" fontSize="48" fill="#383A58">?</text>

      {/* Ground shadow */}
      <ellipse cx="140" cy="210" rx="100" ry="8" fill="#222338" opacity="0.5" />
    </svg>
  )
}
