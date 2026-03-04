interface LoopNoteLogoProps {
  size?: number
  withText?: boolean
  className?: string
}

export function LoopNoteLogo({ size = 32, withText = false, className = '' }: LoopNoteLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Waveform inside circle */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Circle background */}
        <circle cx="16" cy="16" r="16" fill="#8B5CF6" opacity="0.15" />
        <circle cx="16" cy="16" r="13" fill="#8B5CF6" opacity="0.2" />
        {/* Waveform bars */}
        <rect x="7" y="14" width="2.5" height="4" rx="1.25" fill="#C4B5FD" />
        <rect x="11" y="11" width="2.5" height="10" rx="1.25" fill="#A78BFA" />
        <rect x="15" y="9" width="2.5" height="14" rx="1.25" fill="#8B5CF6" />
        <rect x="19" y="12" width="2.5" height="8" rx="1.25" fill="#A78BFA" />
        <rect x="23" y="15" width="2.5" height="3" rx="1.25" fill="#C4B5FD" />
        {/* Loop arc at top */}
        <path
          d="M10 10 Q16 4 22 10"
          stroke="#8B5CF6"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>

      {withText && (
        <span
          style={{ fontFamily: '"Instrument Serif", Georgia, serif', fontSize: size * 0.65, color: '#F5F0E8', lineHeight: 1 }}
        >
          LoopNote
        </span>
      )}
    </div>
  )
}
