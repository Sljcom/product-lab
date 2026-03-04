interface HeroIllustrationProps {
  className?: string;
}

function HeroIllustration({ className = "w-64 h-64" }: HeroIllustrationProps) {
  return (
    <svg viewBox="0 0 280 280" className={className} fill="none" aria-hidden="true">
      {/* Background glow */}
      <circle cx="140" cy="140" r="120" fill="#7C3AED" opacity="0.05" />
      <circle cx="140" cy="140" r="80" fill="#EC4899" opacity="0.05" />

      {/* Speech bubble 1 - story setup */}
      <rect x="40" y="60" width="160" height="60" rx="12" fill="#1E1B2E" stroke="#7C3AED" strokeWidth="2" />
      <rect x="44" y="72" width="80" height="6" rx="3" fill="#A78BFA" opacity="0.6" />
      <rect x="44" y="84" width="120" height="6" rx="3" fill="#A3A0B8" opacity="0.4" />
      <rect x="44" y="96" width="60" height="6" rx="3" fill="#A3A0B8" opacity="0.4" />
      {/* Tail */}
      <polygon points="80,120 90,120 75,136" fill="#1E1B2E" />
      <line x1="80" y1="120" x2="75" y2="136" stroke="#7C3AED" strokeWidth="2" />

      {/* Speech bubble 2 - plot twist */}
      <rect x="100" y="150" width="150" height="50" rx="12" fill="#1E1B2E" stroke="#EC4899" strokeWidth="2" />
      <rect x="108" y="162" width="100" height="6" rx="3" fill="#EC4899" opacity="0.5" />
      <rect x="108" y="174" width="70" height="6" rx="3" fill="#A3A0B8" opacity="0.4" />
      {/* Tail */}
      <polygon points="210,200 220,200 225,216" fill="#1E1B2E" />
      <line x1="220" y1="200" x2="225" y2="216" stroke="#EC4899" strokeWidth="2" />

      {/* Sparkle effects */}
      <g fill="#F97316">
        <path d="M220 50L222 56L228 58L222 60L220 66L218 60L212 58L218 56Z" />
        <path d="M60 180L61.5 184L65.5 185.5L61.5 187L60 191L58.5 187L54.5 185.5L58.5 184Z" opacity="0.7" />
        <path d="M240 130L241 133L244 134L241 135L240 138L239 135L236 134L239 133Z" opacity="0.5" />
      </g>

      {/* Twist spiral */}
      <path
        d="M30 230C30 230 50 210 70 215C90 220 80 240 100 235C120 230 110 210 130 215"
        stroke="#7C3AED"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.3"
      />
    </svg>
  );
}

export default HeroIllustration;
