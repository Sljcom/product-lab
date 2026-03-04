export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-xl mx-auto"
      aria-hidden="true"
    >
      {/* Background decorative elements */}
      <circle cx="60" cy="60" r="40" fill="#FDE8D8" opacity="0.6" />
      <circle cx="420" cy="260" r="50" fill="#F9A8C9" opacity="0.4" />
      <circle cx="400" cy="40" r="30" fill="#93C5FD" opacity="0.4" />

      {/* Bingo Card — main element, slightly rotated */}
      <g transform="rotate(-8, 140, 160)">
        <rect x="40" y="80" width="200" height="180" rx="12" fill="white" stroke="#E7E5E4" strokeWidth="1.5" />
        <rect x="40" y="80" width="200" height="180" rx="12" fill="url(#card-shadow)" opacity="0.05" />
        {/* Header */}
        <rect x="40" y="80" width="200" height="36" rx="12" fill="#F4623A" />
        <rect x="40" y="104" width="200" height="12" fill="#F4623A" />
        <text x="140" y="104" fontFamily="serif" fontSize="18" fontWeight="700" fill="white" textAnchor="middle">BINGO</text>
        {/* Grid lines */}
        {[0, 1, 2, 3].map((i) => (
          <line key={`v${i}`} x1={80 + i * 40} y1="116" x2={80 + i * 40} y2="260" stroke="#E7E5E4" strokeWidth="1" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1="40" y1={152 + i * 36} x2="240" y2={152 + i * 36} stroke="#E7E5E4" strokeWidth="1" />
        ))}
        {/* Free Space */}
        <rect x="120" y="188" width="40" height="36" rx="4" fill="#FDE8D8" />
        <text x="140" y="211" fontFamily="sans-serif" fontSize="7" fontWeight="600" fill="#F4623A" textAnchor="middle">FREE</text>
        {/* Sample words */}
        {["STAR", "MOON", "SUN", "SKY"].map((word, i) => (
          <text key={word} x={62 + (i % 5) * 40} y={136 + Math.floor(i / 5) * 36} fontFamily="sans-serif" fontSize="7" fill="#44403C" textAnchor="middle">{word}</text>
        ))}
      </g>

      {/* Word Search — behind and to the right */}
      <g transform="rotate(6, 340, 160)">
        <rect x="240" y="60" width="200" height="200" rx="12" fill="white" stroke="#E7E5E4" strokeWidth="1.5" />
        <rect x="240" y="60" width="200" height="30" rx="12" fill="#7CAE8F" />
        <rect x="240" y="78" width="200" height="12" fill="#7CAE8F" />
        <text x="340" y="80" fontFamily="sans-serif" fontSize="10" fontWeight="600" fill="white" textAnchor="middle">WORD SEARCH</text>
        {/* Grid of letters */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 9 }).map((_, col) => {
            const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
            const letter = letters[Math.floor(Math.random() * letters.length)] ?? "A";
            const isHighlighted = (row === 2 && col >= 1 && col <= 5) || (row === 4 && col >= 2 && col <= 6);
            return (
              <text
                key={`${row}-${col}`}
                x={257 + col * 21}
                y={112 + row * 18}
                fontFamily="monospace"
                fontSize="9"
                fill={isHighlighted ? "#F4623A" : "#78716C"}
                fontWeight={isHighlighted ? "700" : "400"}
                textAnchor="middle"
              >
                {letter}
              </text>
            );
          })
        )}
      </g>

      {/* Confetti pieces floating */}
      <rect x="180" y="30" width="12" height="6" rx="2" fill="#F4623A" transform="rotate(30 186 33)" opacity="0.8" />
      <rect x="300" y="280" width="10" height="5" rx="2" fill="#F9A8C9" transform="rotate(-20 305 282)" opacity="0.7" />
      <rect x="80" y="260" width="8" height="14" rx="2" fill="#FCD34D" transform="rotate(45 84 267)" opacity="0.7" />
      <circle cx="350" cy="80" r="5" fill="#93C5FD" opacity="0.8" />
      <circle cx="120" cy="300" r="4" fill="#7CAE8F" opacity="0.7" />
      <circle cx="450" cy="150" r="6" fill="#F4623A" opacity="0.5" />
      <rect x="400" y="200" width="14" height="6" rx="2" fill="#FCD34D" transform="rotate(-35 407 203)" opacity="0.6" />

      <defs>
        <linearGradient id="card-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="transparent" />
          <stop offset="1" stopColor="#1C1917" />
        </linearGradient>
      </defs>
    </svg>
  );
}
