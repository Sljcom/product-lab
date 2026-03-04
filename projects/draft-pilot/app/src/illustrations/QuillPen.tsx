interface QuillPenProps {
  className?: string
}

export function QuillPen({ className = 'w-48 h-48' }: QuillPenProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      {/* Paper sheet */}
      <rect x="40" y="30" width="120" height="150" rx="4" fill="#EFF6FF" stroke="#1E40AF" strokeWidth="1.5" />
      {/* Lines on paper */}
      <line x1="60" y1="60" x2="140" y2="60" stroke="#DBEAFE" strokeWidth="1" />
      <line x1="60" y1="80" x2="130" y2="80" stroke="#DBEAFE" strokeWidth="1" />
      <line x1="60" y1="100" x2="140" y2="100" stroke="#DBEAFE" strokeWidth="1" />
      <line x1="60" y1="120" x2="110" y2="120" stroke="#DBEAFE" strokeWidth="1" />
      {/* Quill pen */}
      <path
        d="M150 20 C140 40, 130 50, 90 140"
        stroke="#1E40AF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M150 20 C160 30, 155 45, 145 55 C138 50, 140 35, 150 20Z"
        fill="#1E40AF"
        opacity="0.15"
        stroke="#1E40AF"
        strokeWidth="1"
      />
      {/* Ink splash at pen tip */}
      <circle cx="88" cy="143" r="3" fill="#1E40AF" opacity="0.4" />
      <circle cx="93" cy="147" r="2" fill="#1E40AF" opacity="0.3" />
      {/* Blinking cursor line */}
      <line x1="60" y1="140" x2="85" y2="140" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round">
        <animate attributeName="opacity" values="1;0.3;1" dur="1.5s" repeatCount="indefinite" />
      </line>
    </svg>
  )
}
