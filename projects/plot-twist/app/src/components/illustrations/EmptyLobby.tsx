interface EmptyLobbyProps {
  className?: string;
}

function EmptyLobby({ className = "w-48 h-48" }: EmptyLobbyProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" aria-hidden="true">
      {/* Ghost player circles */}
      <circle cx="60" cy="80" r="20" fill="#2D2A40" stroke="#A3A0B8" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="100" cy="60" r="20" fill="#2D2A40" stroke="#A3A0B8" strokeWidth="1.5" strokeDasharray="4 3" />
      <circle cx="140" cy="80" r="20" fill="#2D2A40" stroke="#A3A0B8" strokeWidth="1.5" strokeDasharray="4 3" />

      {/* Question marks inside */}
      <text x="60" y="86" textAnchor="middle" fill="#A3A0B8" fontSize="16" fontFamily="sans-serif">?</text>
      <text x="100" y="66" textAnchor="middle" fill="#A3A0B8" fontSize="16" fontFamily="sans-serif">?</text>
      <text x="140" y="86" textAnchor="middle" fill="#A3A0B8" fontSize="16" fontFamily="sans-serif">?</text>

      {/* Dotted connection lines */}
      <line x1="75" y1="72" x2="85" y2="66" stroke="#A3A0B8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />
      <line x1="115" y1="66" x2="125" y2="72" stroke="#A3A0B8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

      {/* Waiting dots animation hint */}
      <circle cx="85" cy="130" r="4" fill="#7C3AED" opacity="0.6" />
      <circle cx="100" cy="130" r="4" fill="#7C3AED" opacity="0.4" />
      <circle cx="115" cy="130" r="4" fill="#7C3AED" opacity="0.2" />

      {/* Text */}
      <text x="100" y="160" textAnchor="middle" fill="#A3A0B8" fontSize="12" fontFamily="sans-serif">Waiting for players...</text>
    </svg>
  );
}

export default EmptyLobby;
