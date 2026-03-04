import { cn } from "@/lib/utils";

interface EmptyRoomIllustrationProps {
  className?: string;
}

function EmptyRoomIllustration({ className }: EmptyRoomIllustrationProps) {
  return (
    <svg viewBox="0 0 200 160" className={cn("text-brand-text-muted", className)} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Desk */}
      <rect x="30" y="90" width="140" height="6" rx="2" fill="currentColor" opacity="0.3" />
      <rect x="40" y="96" width="4" height="40" rx="1" fill="currentColor" opacity="0.2" />
      <rect x="156" y="96" width="4" height="40" rx="1" fill="currentColor" opacity="0.2" />

      {/* Keyboard */}
      <rect x="55" y="72" width="90" height="18" rx="4" fill="currentColor" opacity="0.25" />
      {/* Keys */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect
          key={`top-${i}`}
          x={60 + i * 9}
          y={75}
          width={7}
          height={5}
          rx={1}
          fill="currentColor"
          opacity="0.15"
        />
      ))}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={`bot-${i}`}
          x={64 + i * 9}
          y={82}
          width={7}
          height={5}
          rx={1}
          fill="currentColor"
          opacity="0.15"
        />
      ))}

      {/* Monitor */}
      <rect x="70" y="25" width="60" height="42" rx="4" fill="currentColor" opacity="0.2" />
      <rect x="74" y="29" width="52" height="34" rx="2" fill="currentColor" opacity="0.1" />
      <rect x="93" y="67" width="14" height="5" rx="1" fill="currentColor" opacity="0.2" />

      {/* Blinking cursor on screen */}
      <rect x="88" y="42" width="2" height="12" rx="1" fill="#7C6DFA" opacity="0.6" className="animate-cursor-blink" />

      {/* "Waiting..." text dots */}
      <circle cx="96" cy="48" r="1.5" fill="currentColor" opacity="0.3" />
      <circle cx="102" cy="48" r="1.5" fill="currentColor" opacity="0.2" />
      <circle cx="108" cy="48" r="1.5" fill="currentColor" opacity="0.1" />
    </svg>
  );
}

export default EmptyRoomIllustration;
