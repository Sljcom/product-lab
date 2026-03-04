interface LogoProps {
  className?: string;
  showText?: boolean;
}

function Logo({ className = "h-6", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 32 32" className="h-full" fill="none">
        {/* Rounded square (browser tab) */}
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="7"
          fill="var(--color-primary)"
        />
        {/* Crack/break line */}
        <path
          d="M16 6 L14 14 L18 16 L14 26"
          stroke="var(--color-bg)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Leaf sprouting from crack */}
        <path
          d="M18 14 Q22 10 24 13 Q22 16 18 14Z"
          fill="var(--color-success)"
          opacity="0.9"
        />
        <path
          d="M18 14 Q20 8 18 6"
          stroke="var(--color-success)"
          strokeWidth="1"
          fill="none"
          opacity="0.7"
        />
      </svg>
      {showText && (
        <span className="font-heading text-base font-bold leading-none">
          <span className="text-primary">Screen</span>
          <span className="text-secondary">Break</span>
        </span>
      )}
    </div>
  );
}

export default Logo;
