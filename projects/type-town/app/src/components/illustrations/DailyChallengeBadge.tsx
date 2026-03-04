import { cn } from "@/lib/utils";

interface DailyChallengeBadgeProps {
  className?: string;
  streak?: number;
}

function DailyChallengeBadge({ className, streak = 0 }: DailyChallengeBadgeProps) {
  return (
    <svg viewBox="0 0 64 64" className={cn(className)} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer ring */}
      <circle cx="32" cy="32" r="30" stroke="#7C6DFA" strokeWidth="2" opacity="0.3" />
      <circle cx="32" cy="32" r="26" fill="#2D2660" />

      {/* Flame */}
      <path
        d="M32 18c0 0-10 8-10 18a10 10 0 0020 0c0-10-10-18-10-18z"
        fill="#F5A623"
        opacity="0.9"
      />
      <path
        d="M32 24c0 0-6 5-6 12a6 6 0 0012 0c0-7-6-12-6-12z"
        fill="#FB923C"
      />
      <path
        d="M32 30c0 0-3 3-3 7a3 3 0 006 0c0-4-3-7-3-7z"
        fill="#F2F2F7"
        opacity="0.8"
      />

      {/* Streak number */}
      {streak > 0 && (
        <text
          x="32"
          y="52"
          textAnchor="middle"
          fontSize="8"
          fill="#F2F2F7"
          fontFamily="Space Grotesk"
          fontWeight="bold"
        >
          {streak}
        </text>
      )}
    </svg>
  );
}

export default DailyChallengeBadge;
