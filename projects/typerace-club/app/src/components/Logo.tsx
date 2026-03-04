interface LogoProps {
  className?: string
  compact?: boolean
}

export function Logo({ className = '', compact = false }: LogoProps) {
  if (compact) {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-lg bg-[var(--color-race-gold)] font-heading font-bold text-[var(--color-ink)] ${className}`}
        style={{ width: 36, height: 36, fontSize: 15, letterSpacing: '-0.02em' }}
      >
        TR
      </div>
    )
  }

  return (
    <div className={`inline-flex items-center gap-0.5 ${className}`}>
      <span
        className="font-heading font-bold text-[var(--color-cloud)] leading-none"
        style={{ fontSize: 'inherit' }}
      >
        TypeRace
      </span>
      <span
        className="font-heading font-medium text-[var(--color-race-gold)] leading-none"
        style={{ fontSize: 'inherit' }}
      >
        .club
      </span>
    </div>
  )
}
