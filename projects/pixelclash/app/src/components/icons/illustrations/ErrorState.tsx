// Pixel art: broken canvas frame with pixels scattering

export function ErrorState({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      style={{ imageRendering: "pixelated" }}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Broken frame pieces */}
      <rect x="4" y="4" width="26" height="4" fill="#2A2A3A" />
      <rect x="4" y="4" width="4" height="28" fill="#2A2A3A" />
      {/* Crack across frame */}
      <rect x="28" y="4" width="4" height="2" fill="#2A2A3A" />
      <rect x="30" y="6" width="2" height="4" fill="#2A2A3A" />
      {/* Top-right frame piece (tilted) */}
      <rect x="36" y="2" width="24" height="4" fill="#2A2A3A" transform="rotate(5, 36, 2)" />
      <rect x="58" y="4" width="4" height="24" fill="#2A2A3A" />
      {/* Bottom frame broken */}
      <rect x="4" y="54" width="20" height="4" fill="#2A2A3A" />
      <rect x="4" y="32" width="4" height="24" fill="#2A2A3A" />
      <rect x="40" y="58" width="22" height="4" fill="#2A2A3A" />
      <rect x="58" y="34" width="4" height="26" fill="#2A2A3A" />
      {/* Scattered pixels */}
      <rect x="30" y="10" width="4" height="4" fill="#FF3B3B" />
      <rect x="22" y="20" width="4" height="4" fill="#00E5FF" />
      <rect x="40" y="18" width="4" height="4" fill="#FF2D7B" />
      <rect x="14" y="36" width="4" height="4" fill="#FFB800" />
      <rect x="44" y="40" width="4" height="4" fill="#39FF14" />
      <rect x="20" y="48" width="2" height="2" fill="#00E5FF" />
      <rect x="50" y="12" width="2" height="2" fill="#FF3B3B" />
      <rect x="34" y="52" width="2" height="2" fill="#FF2D7B" />
      {/* Warning sign in center */}
      <rect x="26" y="28" width="12" height="2" fill="#FFB800" />
      <rect x="24" y="30" width="16" height="2" fill="#FFB800" />
      <rect x="22" y="32" width="20" height="2" fill="#FFB800" />
      <rect x="30" y="24" width="4" height="6" fill="#FFB800" />
      <rect x="30" y="34" width="4" height="4" fill="#FFB800" />
    </svg>
  );
}
