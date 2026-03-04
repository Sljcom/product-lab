interface HeroIllustrationProps {
  className?: string;
}

export function HeroIllustration({ className = "" }: HeroIllustrationProps) {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Source photo box */}
      <rect x="20" y="60" width="120" height="120" rx="16" fill="#E8E4DF" />
      <rect x="20" y="60" width="120" height="120" rx="16" stroke="#D0CAC4" strokeWidth="1.5" />
      {/* Photo content suggestion */}
      <rect x="36" y="76" width="88" height="56" rx="8" fill="#C8C0B8" />
      <circle cx="56" cy="96" r="10" fill="#A89880" />
      <rect x="36" y="140" width="88" height="8" rx="4" fill="#D8D0C8" />
      <rect x="36" y="154" width="64" height="8" rx="4" fill="#D8D0C8" />

      {/* Arrow 1 */}
      <path d="M148 120 L188 120" stroke="#2D1B69" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M184 116 L192 120 L184 124" fill="#2D1B69" />

      {/* Color dots (extracted palette) */}
      <circle cx="210" cy="100" r="18" fill="#C1633B" />
      <circle cx="210" cy="140" r="18" fill="#7B9E7B" />
      <circle cx="240" cy="120" r="18" fill="#F0E6D6" />
      <circle cx="240" cy="84" r="14" fill="#4A3728" />
      <circle cx="240" cy="156" r="14" fill="#B8A090" />

      {/* Arrow 2 */}
      <path d="M262 120 L302 120" stroke="#2D1B69" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M298 116 L306 120 L298 124" fill="#2D1B69" />

      {/* Brand card output */}
      <rect x="320" y="50" width="140" height="180" rx="16" fill="white" />
      <rect x="320" y="50" width="140" height="180" rx="16" stroke="#E8E4DF" strokeWidth="1.5" />
      {/* Top color bar */}
      <rect x="320" y="50" width="140" height="5" rx="3"
        fill="url(#heroGrad)" />
      {/* Brand name line */}
      <rect x="336" y="68" width="80" height="12" rx="4" fill="#1A1A2E" opacity="0.85" />
      {/* Color swatches */}
      <rect x="336" y="92" width="20" height="20" rx="5" fill="#C1633B" />
      <rect x="362" y="92" width="20" height="20" rx="5" fill="#7B9E7B" />
      <rect x="388" y="92" width="20" height="20" rx="5" fill="#F0E6D6" />
      <rect x="414" y="92" width="20" height="20" rx="5" fill="#4A3728" />
      {/* Hex lines */}
      <rect x="336" y="118" width="40" height="6" rx="3" fill="#E8E4DF" />
      <rect x="362" y="118" width="40" height="6" rx="3" fill="#E8E4DF" />
      {/* Typography preview */}
      <rect x="336" y="138" width="96" height="16" rx="4" fill="#1A1A2E" opacity="0.7" />
      <rect x="336" y="160" width="108" height="8" rx="3" fill="#E8E4DF" />
      <rect x="336" y="174" width="80" height="8" rx="3" fill="#E8E4DF" />
      {/* Download button */}
      <rect x="336" y="196" width="108" height="22" rx="8" fill="#F06449" />
      <rect x="348" y="203" width="64" height="8" rx="3" fill="white" opacity="0.9" />

      {/* Definitions */}
      <defs>
        <linearGradient id="heroGrad" x1="320" y1="52" x2="460" y2="52" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2D1B69" />
          <stop offset="50%" stopColor="#F06449" />
          <stop offset="100%" stopColor="#F5C842" />
        </linearGradient>
      </defs>
    </svg>
  );
}
