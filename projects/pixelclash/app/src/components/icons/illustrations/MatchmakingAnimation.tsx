export function MatchmakingAnimation() {
  return (
    <svg width="160" height="80" viewBox="0 0 80 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }} aria-hidden="true">
      {/* Left player (cyan) */}
      <rect x="4" y="8" width="8" height="8" fill="#00E5FF" />
      <rect x="2" y="16" width="12" height="10" fill="#00E5FF" opacity="0.8" />
      <rect x="0" y="16" width="2" height="8" fill="#00E5FF" opacity="0.6" />
      <rect x="14" y="16" width="2" height="8" fill="#00E5FF" opacity="0.6" />
      <rect x="4" y="26" width="4" height="8" fill="#00E5FF" opacity="0.7" />
      <rect x="8" y="26" width="4" height="8" fill="#00E5FF" opacity="0.7" />
      {/* Right player (magenta) facing left */}
      <rect x="68" y="8" width="8" height="8" fill="#FF2D7B" />
      <rect x="66" y="16" width="12" height="10" fill="#FF2D7B" opacity="0.8" />
      <rect x="64" y="16" width="2" height="8" fill="#FF2D7B" opacity="0.6" />
      <rect x="78" y="16" width="2" height="8" fill="#FF2D7B" opacity="0.6" />
      <rect x="68" y="26" width="4" height="8" fill="#FF2D7B" opacity="0.7" />
      <rect x="72" y="26" width="4" height="8" fill="#FF2D7B" opacity="0.7" />
      {/* VS in middle */}
      <rect x="34" y="14" width="4" height="12" fill="#FFD700" />
      <rect x="34" y="14" width="12" height="4" fill="#FFD700" />
      <rect x="42" y="14" width="4" height="12" fill="#FFD700" />
      <rect x="34" y="22" width="12" height="4" fill="#FFD700" />
    </svg>
  );
}
