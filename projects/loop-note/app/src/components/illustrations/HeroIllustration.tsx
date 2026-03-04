export function HeroIllustration() {
  return (
    <svg
      width="480"
      height="320"
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      {/* Open book base */}
      <ellipse cx="240" cy="260" rx="180" ry="20" fill="#222338" />
      {/* Left page */}
      <path
        d="M80 240 Q160 220 240 230 L240 100 Q160 90 80 110 Z"
        fill="#2A2C45"
        stroke="#383A58"
        strokeWidth="1.5"
      />
      {/* Right page */}
      <path
        d="M400 240 Q320 220 240 230 L240 100 Q320 90 400 110 Z"
        fill="#2A2C45"
        stroke="#383A58"
        strokeWidth="1.5"
      />
      {/* Book spine */}
      <path d="M240 100 L240 230" stroke="#383A58" strokeWidth="2" />
      {/* Left page lines */}
      <line x1="110" y1="150" x2="215" y2="145" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="110" y1="165" x2="215" y2="161" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="110" y1="180" x2="200" y2="177" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="110" y1="195" x2="215" y2="193" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="110" y1="210" x2="180" y2="209" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      {/* Right page lines */}
      <line x1="265" y1="145" x2="370" y2="150" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="265" y1="161" x2="370" y2="165" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="265" y1="177" x2="360" y2="180" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="265" y1="193" x2="370" y2="195" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="265" y1="209" x2="340" y2="210" stroke="#383A58" strokeWidth="1.5" strokeLinecap="round" />

      {/* Waveform rising from book — mood gradient */}
      {/* Bar 1 — mood-1 gray */}
      <rect x="170" y="70" width="10" height="30" rx="5" fill="#4B5563" opacity="0.8" />
      {/* Bar 2 — mood-2 amber */}
      <rect x="190" y="55" width="10" height="45" rx="5" fill="#B45309" opacity="0.85" />
      {/* Bar 3 — violet (peak) */}
      <rect x="210" y="40" width="12" height="60" rx="6" fill="#8B5CF6" />
      {/* Bar 4 — lavender */}
      <rect x="232" y="30" width="12" height="70" rx="6" fill="#A78BFA" />
      {/* Bar 5 — mood-4 teal */}
      <rect x="254" y="45" width="10" height="55" rx="5" fill="#0891B2" opacity="0.85" />
      {/* Bar 6 — mood-5 green */}
      <rect x="274" y="60" width="10" height="40" rx="5" fill="#10B981" opacity="0.8" />
      {/* Bar 7 — lighter green */}
      <rect x="294" y="75" width="10" height="25" rx="5" fill="#10B981" opacity="0.5" />

      {/* Mic circle floating above */}
      <circle cx="240" cy="15" r="14" fill="#8B5CF6" opacity="0.2" />
      <circle cx="240" cy="15" r="10" fill="#8B5CF6" opacity="0.3" />
      {/* Mic icon */}
      <rect x="236" y="7" width="8" height="12" rx="4" fill="#8B5CF6" />
      <path d="M233 15 Q233 22 240 22 Q247 22 247 15" stroke="#8B5CF6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="240" y1="22" x2="240" y2="26" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="236" y1="26" x2="244" y2="26" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round" />

      {/* Glow behind waveform */}
      <ellipse cx="240" cy="100" rx="70" ry="25" fill="#8B5CF6" opacity="0.06" />

      {/* Mood dots scattered */}
      <circle cx="140" cy="50" r="4" fill="#10B981" opacity="0.5" />
      <circle cx="340" cy="70" r="3" fill="#0891B2" opacity="0.4" />
      <circle cx="120" cy="90" r="2" fill="#8B5CF6" opacity="0.3" />
      <circle cx="370" cy="40" r="5" fill="#B45309" opacity="0.3" />
    </svg>
  )
}
