interface EmptyFeedProps {
  className?: string;
}

function EmptyFeed({ className = "w-48 h-48" }: EmptyFeedProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sound wave lines fading out */}
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M30 ${80 + i * 12} Q50 ${70 + i * 12} 70 ${80 + i * 12} Q90 ${90 + i * 12} 110 ${80 + i * 12} Q130 ${70 + i * 12} 150 ${80 + i * 12} Q170 ${90 + i * 12} 190 ${80 + i * 12}`}
          stroke={
            i === 0
              ? "#8B5CF6"
              : i === 1
                ? "#EC4899"
                : i === 2
                  ? "#06B6D4"
                  : "#84CC16"
          }
          strokeWidth={2}
          fill="none"
          opacity={1 - i * 0.2}
          strokeLinecap="round"
        />
      ))}
      {/* Fading dots at the end */}
      <circle cx="170" cy="80" r="3" fill="#6B7194" opacity={0.3} />
      <circle cx="180" cy="92" r="2" fill="#6B7194" opacity={0.2} />
      <circle cx="175" cy="104" r="2.5" fill="#6B7194" opacity={0.15} />
    </svg>
  );
}

export default EmptyFeed;
