interface WinCelebrationProps {
  className?: string;
}

export function WinCelebration({ className }: WinCelebrationProps) {
  return (
    <svg
      width="120"
      height="80"
      viewBox="0 0 60 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: "pixelated" }}
      aria-hidden="true"
      className={className}
    >
      {/* Trophy */}
      <rect x="22" y="4" width="16" height="12" fill="#FFD700" />
      <rect x="18" y="4" width="4" height="8" fill="#FFD700" />
      <rect x="38" y="4" width="4" height="8" fill="#FFD700" />
      <rect x="26" y="16" width="8" height="4" fill="#FFD700" />
      <rect x="22" y="20" width="16" height="4" fill="#CD7F32" />
      {/* Shine */}
      <rect x="26" y="6" width="4" height="4" fill="#FFFFFF" opacity="0.4" />
      {/* Confetti */}
      <rect x="4" y="4" width="4" height="4" fill="#FF2D7B" />
      <rect x="8" y="12" width="4" height="4" fill="#00E5FF" />
      <rect x="2" y="18" width="4" height="4" fill="#39FF14" />
      <rect x="10" y="24" width="4" height="4" fill="#FFB800" />
      <rect x="52" y="4" width="4" height="4" fill="#00E5FF" />
      <rect x="48" y="12" width="4" height="4" fill="#FF2D7B" />
      <rect x="54" y="20" width="4" height="4" fill="#FFD700" />
      <rect x="46" y="26" width="4" height="4" fill="#39FF14" />
      <rect x="20" y="32" width="4" height="4" fill="#FF2D7B" />
      <rect x="36" y="32" width="4" height="4" fill="#00E5FF" />
    </svg>
  );
}
