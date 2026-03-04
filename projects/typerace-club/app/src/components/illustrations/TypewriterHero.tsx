/** Decorative typewriter keys pattern for the homepage hero background */
export function TypewriterHero({ className }: { className?: string }) {
  const keys = [
    { x: 0, y: 0, char: 'T', size: 40 },
    { x: 48, y: 0, char: 'Y', size: 40 },
    { x: 96, y: 0, char: 'P', size: 40 },
    { x: 144, y: 0, char: 'E', size: 40 },
    { x: 192, y: 0, char: '>', size: 40 },
    { x: 0, y: 48, char: 'R', size: 40 },
    { x: 48, y: 48, char: 'A', size: 40 },
    { x: 96, y: 48, char: 'C', size: 40 },
    { x: 144, y: 48, char: 'E', size: 40 },
    { x: 192, y: 48, char: '.', size: 40 },
    { x: 0, y: 96, char: '1', size: 40 },
    { x: 48, y: 96, char: '2', size: 40 },
    { x: 96, y: 96, char: '3', size: 40 },
    { x: 144, y: 96, char: '4', size: 40 },
    { x: 192, y: 96, char: '5', size: 40 },
  ];

  return (
    <svg
      viewBox="0 0 240 144"
      width="240"
      height="144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {keys.map((key) => (
        <g key={`${key.x}-${key.y}`}>
          <rect
            x={key.x + 2}
            y={key.y + 2}
            width={key.size - 4}
            height={key.size - 4}
            rx="6"
            fill="#151820"
            stroke="#2A2E42"
            strokeWidth="1"
          />
          <text
            x={key.x + key.size / 2}
            y={key.y + key.size / 2 + 6}
            fontFamily="Space Grotesk, sans-serif"
            fontSize="14"
            fontWeight="600"
            fill="#2A2E42"
            textAnchor="middle"
          >
            {key.char}
          </text>
        </g>
      ))}
    </svg>
  );
}
