interface EmptyRoomsProps {
  className?: string;
}

function EmptyRooms({ className = "w-48 h-48" }: EmptyRoomsProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Overlapping circles like a Venn diagram of sound waves */}
      <circle cx="80" cy="90" r="40" stroke="#8B5CF6" strokeWidth={1.5} opacity={0.4} />
      <circle cx="120" cy="90" r="40" stroke="#EC4899" strokeWidth={1.5} opacity={0.4} />
      <circle cx="100" cy="70" r="40" stroke="#06B6D4" strokeWidth={1.5} opacity={0.3} />
      {/* Center intersection glow */}
      <circle cx="100" cy="85" r="15" fill="#8B5CF6" opacity={0.1}>
        <animate
          attributeName="opacity"
          values="0.05;0.15;0.05"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      {/* Small connection dots */}
      <circle cx="100" cy="85" r="3" fill="#8B5CF6" opacity={0.5} />
      {/* Subtle wave at bottom */}
      <path
        d="M50 150 Q75 140 100 150 Q125 160 150 150"
        stroke="#6B7194"
        strokeWidth={1}
        fill="none"
        opacity={0.25}
      />
    </svg>
  );
}

export default EmptyRooms;
