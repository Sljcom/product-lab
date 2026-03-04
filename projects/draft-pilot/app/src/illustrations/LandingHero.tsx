interface LandingHeroProps {
  className?: string
}

export function LandingHero({ className = 'w-full max-w-lg' }: LandingHeroProps) {
  return (
    <svg viewBox="0 0 500 300" className={className} fill="none" aria-hidden="true">
      {/* Editor window frame */}
      <rect x="30" y="20" width="440" height="260" rx="12" fill="white" stroke="#E2E8F0" strokeWidth="1.5" />
      {/* Title bar */}
      <rect x="30" y="20" width="440" height="36" rx="12" fill="#F8FAFC" />
      <rect x="30" y="44" width="440" height="12" fill="#F8FAFC" />
      <circle cx="54" cy="38" r="5" fill="#FCA5A5" />
      <circle cx="72" cy="38" r="5" fill="#FCD34D" />
      <circle cx="90" cy="38" r="5" fill="#86EFAC" />
      <text x="250" y="42" textAnchor="middle" fontFamily="system-ui" fontSize="11" fill="#94A3B8">DraftPilot</text>

      {/* Sidebar divider */}
      <line x1="350" y1="56" x2="350" y2="280" stroke="#E2E8F0" strokeWidth="1" />

      {/* Text lines with colored highlighting */}
      {/* Easy sentence */}
      <rect x="50" y="70" width="180" height="16" rx="2" fill="#D1FAE5" opacity="0.7" />
      <rect x="50" y="73" width="160" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* Moderate sentence */}
      <rect x="50" y="96" width="260" height="16" rx="2" fill="#FEF3C7" opacity="0.7" />
      <rect x="50" y="99" width="240" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* Easy sentence */}
      <rect x="50" y="122" width="140" height="16" rx="2" fill="#D1FAE5" opacity="0.7" />
      <rect x="50" y="125" width="120" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* Hard sentence */}
      <rect x="50" y="148" width="280" height="16" rx="2" fill="#FFE4E6" opacity="0.7" />
      <rect x="50" y="151" width="260" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* Easy */}
      <rect x="50" y="174" width="200" height="16" rx="2" fill="#D1FAE5" opacity="0.7" />
      <rect x="50" y="177" width="180" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* Passive voice */}
      <rect x="50" y="200" width="220" height="16" rx="2" fill="#EDE9FE" opacity="0.7" />
      <rect x="50" y="203" width="200" height="10" rx="2" fill="#94A3B8" opacity="0.2" />

      {/* More lines */}
      <rect x="50" y="226" width="170" height="10" rx="2" fill="#94A3B8" opacity="0.15" />
      <rect x="50" y="246" width="250" height="10" rx="2" fill="#94A3B8" opacity="0.1" />

      {/* Sidebar metrics */}
      <text x="370" y="78" fontFamily="system-ui" fontSize="8" fill="#94A3B8" fontWeight="600" letterSpacing="1">READABILITY</text>
      <text x="370" y="100" fontFamily="monospace" fontSize="22" fill="#059669" fontWeight="700">6.2</text>
      <text x="407" y="100" fontFamily="system-ui" fontSize="9" fill="#94A3B8">grade</text>
      <text x="370" y="112" fontFamily="system-ui" fontSize="8" fill="#64748B">6th Grade</text>

      <line x1="365" y1="124" x2="455" y2="124" stroke="#F1F5F9" strokeWidth="1" />

      <text x="370" y="140" fontFamily="system-ui" fontSize="8" fill="#94A3B8" fontWeight="600" letterSpacing="1">PASSIVE VOICE</text>
      <text x="370" y="162" fontFamily="monospace" fontSize="22" fill="#F59E0B" fontWeight="700">17%</text>
      <text x="370" y="174" fontFamily="system-ui" fontSize="8" fill="#64748B">2 of 12 sentences</text>

      <line x1="365" y1="186" x2="455" y2="186" stroke="#F1F5F9" strokeWidth="1" />

      <text x="370" y="202" fontFamily="system-ui" fontSize="8" fill="#94A3B8" fontWeight="600" letterSpacing="1">ADVERBS</text>
      <text x="370" y="224" fontFamily="monospace" fontSize="22" fill="#1F2937" fontWeight="700">5</text>

      <line x1="365" y1="238" x2="455" y2="238" stroke="#F1F5F9" strokeWidth="1" />

      <text x="370" y="254" fontFamily="system-ui" fontSize="8" fill="#94A3B8" fontWeight="600" letterSpacing="1">WORDS</text>
      <text x="370" y="272" fontFamily="monospace" fontSize="16" fill="#1F2937" fontWeight="700">347</text>

      {/* Animated cursor */}
      <rect x="270" y="200" width="2" height="14" fill="#1E40AF">
        <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
      </rect>
    </svg>
  )
}
