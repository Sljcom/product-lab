// WordForge logo — stylized wordmark with inline SVG anvil-W mark

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  dark?: boolean
}

export function Logo({ size = 'md', dark = false }: LogoProps) {
  const sizes = {
    sm: { mark: 24, text: 18 },
    md: { mark: 32, text: 24 },
    lg: { mark: 48, text: 36 },
  }
  const { mark, text } = sizes[size]
  const fill = dark ? '#FAFAF9' : '#1C1917'
  const amber = '#F59E0B'

  return (
    <div className="flex items-center gap-2">
      {/* Anvil W mark */}
      <svg
        width={mark}
        height={mark}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        {/* Anvil base */}
        <rect x="4" y="22" width="24" height="5" rx="1.5" fill={amber} />
        {/* Anvil horn */}
        <path d="M4 22 L4 19 Q4 18 5 18 L9 18 L9 22 Z" fill={amber} />
        {/* Anvil body */}
        <rect x="7" y="14" width="18" height="8" rx="1" fill={amber} />
        {/* W letterform carved into anvil */}
        <path
          d="M9 16 L11 21 L13.5 17.5 L16 21 L18.5 17.5 L21 21 L23 16"
          stroke={dark ? '#1C1917' : '#FAFAF9'}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Forge spark */}
        <circle cx="24" cy="12" r="1.5" fill={amber} opacity="0.8" />
        <circle cx="27" cy="10" r="1" fill={amber} opacity="0.5" />
        <circle cx="22" cy="9" r="1" fill={amber} opacity="0.4" />
      </svg>

      {/* Wordmark text */}
      <span
        style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: text,
          fontWeight: 700,
          color: fill,
          letterSpacing: '-0.02em',
          lineHeight: 1,
        }}
      >
        Word<span style={{ color: amber }}>Forge</span>
      </span>
    </div>
  )
}
