import { cn } from "@/lib/utils";

interface NotFoundIllustrationProps {
  className?: string;
}

function NotFoundIllustration({ className }: NotFoundIllustrationProps) {
  return (
    <svg viewBox="0 0 240 180" className={cn("text-brand-text-muted", className)} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Keyboard body */}
      <rect x="20" y="70" width="200" height="80" rx="8" fill="currentColor" opacity="0.2" />
      <rect x="24" y="74" width="192" height="72" rx="6" fill="currentColor" opacity="0.1" />

      {/* Top row keys */}
      {Array.from({ length: 12 }).map((_, i) => (
        <rect
          key={`top-${i}`}
          x={30 + i * 16}
          y={80}
          width={13}
          height={13}
          rx={2}
          fill={i === 4 ? "transparent" : "currentColor"}
          opacity={i === 4 ? 0 : 0.2}
          stroke={i === 4 ? "#F06292" : "none"}
          strokeWidth={i === 4 ? 1.5 : 0}
          strokeDasharray={i === 4 ? "3 2" : "none"}
        />
      ))}

      {/* Middle row keys */}
      {Array.from({ length: 11 }).map((_, i) => (
        <rect
          key={`mid-${i}`}
          x={36 + i * 16}
          y={97}
          width={13}
          height={13}
          rx={2}
          fill="currentColor"
          opacity="0.2"
        />
      ))}

      {/* Bottom row keys */}
      {Array.from({ length: 10 }).map((_, i) => (
        <rect
          key={`bot-${i}`}
          x={42 + i * 16}
          y={114}
          width={13}
          height={13}
          rx={2}
          fill="currentColor"
          opacity="0.2"
        />
      ))}

      {/* Space bar */}
      <rect x="70" y="131" width="100" height="10" rx="3" fill="currentColor" opacity="0.2" />

      {/* Missing key floating away */}
      <g transform="translate(90, 30) rotate(-15)">
        <rect width="16" height="16" rx="3" fill="#7C6DFA" opacity="0.6" />
        <text x="5" y="12" fontSize="8" fill="#F2F2F7" fontFamily="JetBrains Mono" fontWeight="bold">?</text>
      </g>

      {/* Float lines */}
      <path d="M98 50 Q95 55 92 48" stroke="#7C6DFA" strokeWidth="1" opacity="0.3" fill="none" />
      <path d="M106 45 Q110 42 108 38" stroke="#7C6DFA" strokeWidth="1" opacity="0.2" fill="none" />

      {/* Text */}
      <text x="120" y="170" textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.5" fontFamily="Inter">
        You're in the wrong room.
      </text>
    </svg>
  );
}

export default NotFoundIllustration;
