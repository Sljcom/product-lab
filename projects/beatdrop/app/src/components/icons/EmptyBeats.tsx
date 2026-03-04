interface EmptyBeatsProps {
  className?: string;
}

function EmptyBeats({ className = "w-48 h-48" }: EmptyBeatsProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Muted step sequencer grid */}
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => (
          <rect
            key={`${row}-${col}`}
            x={20 + col * 22}
            y={50 + row * 22}
            width={18}
            height={18}
            rx={3}
            fill="#1A1F30"
            stroke="#1E2336"
            strokeWidth={0.5}
          />
        )),
      )}
      {/* Single pulsing cell in violet */}
      <rect x={86} y={72} width={18} height={18} rx={3} fill="#8B5CF6" opacity={0.8}>
        <animate
          attributeName="opacity"
          values="0.4;0.9;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </rect>
      {/* Glow around the pulsing cell */}
      <rect x={84} y={70} width={22} height={22} rx={4} fill="none" stroke="#8B5CF6" strokeWidth={1} opacity={0.3}>
        <animate
          attributeName="opacity"
          values="0.1;0.4;0.1"
          dur="2s"
          repeatCount="indefinite"
        />
      </rect>
      {/* Subtle sound wave lines below */}
      <path
        d="M60 160 Q70 150 80 160 Q90 170 100 160 Q110 150 120 160 Q130 170 140 160"
        stroke="#6B7194"
        strokeWidth={1.5}
        fill="none"
        opacity={0.3}
      />
    </svg>
  );
}

export default EmptyBeats;
