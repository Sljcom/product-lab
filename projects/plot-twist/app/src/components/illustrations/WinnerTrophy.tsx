interface WinnerTrophyProps {
  className?: string;
}

function WinnerTrophy({ className = "w-32 h-32" }: WinnerTrophyProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" role="img" aria-label="Winner trophy">
      <defs>
        <linearGradient id="trophy-grad" x1="35" y1="25" x2="85" y2="72">
          <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#F97316" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Glow */}
      <circle cx="60" cy="50" r="40" fill="#F97316" opacity="0.08" />

      {/* Trophy cup */}
      <path
        d="M35 25H85V45C85 62 75 72 60 72C45 72 35 62 35 45V25Z"
        fill="url(#trophy-grad)"
        stroke="#F97316"
        strokeWidth="2"
      />

      {/* Trophy handles */}
      <path d="M35 30C25 30 20 40 25 50C28 55 33 55 35 52" stroke="#F97316" strokeWidth="2" fill="none" />
      <path d="M85 30C95 30 100 40 95 50C92 55 87 55 85 52" stroke="#F97316" strokeWidth="2" fill="none" />

      {/* Trophy base */}
      <rect x="50" y="72" width="20" height="12" rx="2" fill="#F97316" opacity="0.3" stroke="#F97316" strokeWidth="1.5" />
      <rect x="42" y="84" width="36" height="8" rx="3" fill="#F97316" opacity="0.2" stroke="#F97316" strokeWidth="1.5" />

      {/* Star on trophy */}
      <path
        d="M60 35L63 44H72L65 49L67 58L60 53L53 58L55 49L48 44H57Z"
        fill="#F97316"
        opacity="0.8"
      />

      {/* Sparkles */}
      <path d="M25 20L26.5 24L30.5 25.5L26.5 27L25 31L23.5 27L19.5 25.5L23.5 24Z" fill="#EC4899" opacity="0.6" />
      <path d="M95 15L96 18L99 19L96 20L95 23L94 20L91 19L94 18Z" fill="#7C3AED" opacity="0.6" />
      <path d="M45 10L46 13L49 14L46 15L45 18L44 15L41 14L44 13Z" fill="#F97316" opacity="0.4" />
    </svg>
  );
}

export default WinnerTrophy;
