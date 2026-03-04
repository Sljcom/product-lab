import { clsx } from 'clsx'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  className?: string
}

export function Logo({ size = 'md', showText = true, className }: LogoProps) {
  const iconSize = { sm: 24, md: 32, lg: 40 }[size]
  const textSize = { sm: 'text-lg', md: 'text-xl', lg: 'text-2xl' }[size]

  return (
    <div className={clsx('flex items-center gap-2', className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="18" fill="#0D9488" opacity="0.15" />
        <circle cx="20" cy="20" r="18" stroke="#0D9488" strokeWidth="2" />
        {/* Left person */}
        <circle cx="15" cy="15" r="3" fill="#0D9488" />
        <path
          d="M9 25c0-3.3 2.7-6 6-6s6 2.7 6 6"
          stroke="#0D9488"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
        {/* Right person (overlapping) */}
        <circle cx="25" cy="15" r="3" fill="#115E59" />
        <path
          d="M19 25c0-3.3 2.7-6 6-6s6 2.7 6 6"
          stroke="#115E59"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      {showText && (
        <span className={clsx('font-heading font-bold text-stone-900', textSize)}>
          CareCircle
        </span>
      )}
    </div>
  )
}
