interface SpilledInkProps {
  className?: string
}

export function SpilledInk({ className = 'w-48 h-48' }: SpilledInkProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      {/* Tipped inkwell */}
      <ellipse cx="100" cy="140" rx="45" ry="8" fill="#1E40AF" opacity="0.08" />
      <rect x="70" y="85" width="40" height="50" rx="3" fill="#1E40AF" opacity="0.15" stroke="#1E40AF" strokeWidth="1.5" transform="rotate(-25 90 110)" />
      <ellipse cx="84" cy="84" rx="18" ry="6" fill="#1E40AF" opacity="0.1" stroke="#1E40AF" strokeWidth="1" transform="rotate(-25 84 84)" />
      {/* Ink spill */}
      <path
        d="M95 115 C100 125, 120 130, 140 135 C145 138, 138 142, 130 142 C115 142, 100 140, 90 135 C80 130, 85 120, 95 115Z"
        fill="#1E40AF"
        opacity="0.12"
      />
      {/* Ink drops */}
      <circle cx="120" cy="128" r="3" fill="#1E40AF" opacity="0.2" />
      <circle cx="135" cy="133" r="2" fill="#1E40AF" opacity="0.15" />
      <circle cx="108" cy="132" r="2.5" fill="#1E40AF" opacity="0.18" />
      {/* Quill pen lying next to */}
      <line x1="50" y1="130" x2="75" y2="100" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M75 100 C80 93, 82 88, 78 82 C74 86, 72 92, 75 100Z" fill="#1E40AF" opacity="0.2" stroke="#1E40AF" strokeWidth="0.5" />
      {/* 404 text */}
      <text
        x="100"
        y="55"
        textAnchor="middle"
        fontFamily="'Literata Variable', Georgia, serif"
        fontSize="32"
        fontWeight="700"
        fill="#1E40AF"
        opacity="0.2"
      >
        404
      </text>
    </svg>
  )
}
