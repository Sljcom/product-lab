interface LogoProps {
  className?: string
  showText?: boolean
}

export function Logo({ className = 'h-7', showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Quill pen icon */}
      <svg viewBox="0 0 24 24" className="h-full" fill="none" aria-hidden="true">
        <path
          d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5l6.74-6.76z"
          stroke="#1E40AF"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="#EFF6FF"
        />
        <line x1="16" y1="8" x2="2" y2="22" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="17.5" y1="15" x2="9" y2="15" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {showText && (
        <span className="font-editor text-lg font-bold italic text-ink-800">
          DraftPilot
        </span>
      )}
    </div>
  )
}
