export function EmptyJournal() {
  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Notebook */}
      <rect x="50" y="40" width="110" height="130" rx="8" fill="#2A2C45" stroke="#383A58" strokeWidth="1.5" />
      {/* Spine */}
      <rect x="50" y="40" width="16" height="130" rx="4" fill="#222338" stroke="#383A58" strokeWidth="1" />
      {/* Spine dots */}
      <circle cx="58" cy="65" r="3" fill="#383A58" />
      <circle cx="58" cy="100" r="3" fill="#383A58" />
      <circle cx="58" cy="135" r="3" fill="#383A58" />

      {/* Page lines */}
      <line x1="80" y1="78" x2="145" y2="78" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="80" y1="93" x2="145" y2="93" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="80" y1="108" x2="135" y2="108" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="80" y1="123" x2="145" y2="123" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="80" y1="138" x2="120" y2="138" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />

      {/* Floating mic */}
      <circle cx="100" cy="175" r="0" fill="transparent" />
      <circle cx="100" cy="28" r="18" fill="#8B5CF6" opacity="0.12" />
      <circle cx="100" cy="28" r="12" fill="#8B5CF6" opacity="0.2" />
      {/* Mic body */}
      <rect x="96" y="20" width="8" height="12" rx="4" fill="#8B5CF6" />
      {/* Mic stand */}
      <path d="M93.5 28.5 Q93.5 35 100 35 Q106.5 35 106.5 28.5" stroke="#8B5CF6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="100" y1="35" x2="100" y2="40" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="96" y1="40" x2="104" y2="40" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" />

      {/* Sparkle dots */}
      <circle cx="145" cy="30" r="2" fill="#C4B5FD" opacity="0.6" />
      <circle cx="155" cy="45" r="1.5" fill="#C4B5FD" opacity="0.4" />
      <circle cx="55" cy="35" r="1.5" fill="#C4B5FD" opacity="0.4" />
    </svg>
  )
}
