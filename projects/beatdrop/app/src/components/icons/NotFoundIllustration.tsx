interface NotFoundIllustrationProps {
  className?: string;
}

function NotFoundIllustration({ className = "w-64 h-48" }: NotFoundIllustrationProps) {
  return (
    <svg
      viewBox="0 0 260 180"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Glitched/broken grid */}
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => {
          const isGlitched = (row + col) % 3 === 0;
          const x = 30 + col * 26;
          const y = 30 + row * 26;
          const offsetX = isGlitched ? (col % 2 === 0 ? 4 : -3) : 0;
          const offsetY = isGlitched ? (row % 2 === 0 ? -3 : 2) : 0;
          const colors = ["#8B5CF6", "#EC4899", "#06B6D4", "#84CC16"];
          return (
            <rect
              key={`${row}-${col}`}
              x={x + offsetX}
              y={y + offsetY}
              width={20}
              height={20}
              rx={3}
              fill={isGlitched ? (colors[row % 4] ?? "#8B5CF6") : "#1A1F30"}
              opacity={isGlitched ? 0.5 : 0.6}
              stroke="#1E2336"
              strokeWidth={0.5}
            />
          );
        }),
      )}
      {/* Scattered cells flying off */}
      <rect x="220" y="20" width={14} height={14} rx={2} fill="#8B5CF6" opacity={0.3} transform="rotate(15 227 27)" />
      <rect x="10" y="140" width={12} height={12} rx={2} fill="#EC4899" opacity={0.25} transform="rotate(-10 16 146)" />
      <rect x="230" y="130" width={10} height={10} rx={2} fill="#06B6D4" opacity={0.2} transform="rotate(25 235 135)" />
      {/* Static/noise lines */}
      <line x1="50" y1="155" x2="210" y2="155" stroke="#6B7194" strokeWidth={0.5} opacity={0.3} strokeDasharray="4 6" />
      <line x1="60" y1="160" x2="200" y2="160" stroke="#6B7194" strokeWidth={0.5} opacity={0.2} strokeDasharray="3 8" />
    </svg>
  );
}

export default NotFoundIllustration;
