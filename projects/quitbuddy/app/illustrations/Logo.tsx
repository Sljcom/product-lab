import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: { icon: 24, text: 16 },
  md: { icon: 32, text: 20 },
  lg: { icon: 40, text: 26 },
};

export function Logo({ className, iconOnly = false, size = 'md' }: LogoProps) {
  const { icon, text } = sizeMap[size];

  return (
    <div className={cn('flex items-center gap-2', className)}>
      {/* Icon: abstract "rising path" — a leaf/sprout growing from a circle */}
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Warm background circle */}
        <circle cx="20" cy="20" r="20" fill="#4A7C59" />
        {/* Stem */}
        <path
          d="M20 28 L20 16"
          stroke="#FAF7F2"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Left leaf */}
        <path
          d="M20 20 C17 18 13 18 12 14 C15 14 19 16 20 20Z"
          fill="#F5C842"
        />
        {/* Right leaf */}
        <path
          d="M20 17 C23 15 27 15 28 11 C25 11 21 13 20 17Z"
          fill="#FAF7F2"
          opacity="0.85"
        />
        {/* Root arc */}
        <path
          d="M14 28 Q20 32 26 28"
          stroke="#FAF7F2"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </svg>

      {!iconOnly && (
        <span
          style={{
            fontFamily: 'Fraunces, Georgia, serif',
            fontSize: `${text}px`,
            fontWeight: 500,
            color: '#2D3142',
            letterSpacing: '-0.01em',
          }}
        >
          QuitBuddy
        </span>
      )}
    </div>
  );
}
