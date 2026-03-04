interface EmptyGalleryProps {
  className?: string;
}

export function EmptyGallery({ className }: EmptyGalleryProps) {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: "pixelated" }}
      aria-hidden="true"
      className={className}
    >
      {/* Easel legs */}
      <rect x="16" y="44" width="4" height="16" fill="#8B4513" />
      <rect x="44" y="44" width="4" height="16" fill="#8B4513" />
      <rect x="28" y="52" width="4" height="12" fill="#8B4513" />
      {/* Canvas frame */}
      <rect x="12" y="8" width="40" height="40" fill="#2A2A3A" />
      <rect x="14" y="10" width="36" height="36" fill="#1E1E2A" />
      {/* Grid lines on empty canvas */}
      <rect x="22" y="10" width="1" height="36" fill="#2A2A3A" />
      <rect x="30" y="10" width="1" height="36" fill="#2A2A3A" />
      <rect x="38" y="10" width="1" height="36" fill="#2A2A3A" />
      <rect x="14" y="19" width="36" height="1" fill="#2A2A3A" />
      <rect x="14" y="28" width="36" height="1" fill="#2A2A3A" />
      <rect x="14" y="37" width="36" height="1" fill="#2A2A3A" />
      {/* Question mark pixel art */}
      <rect x="28" y="18" width="8" height="4" fill="#8888A0" />
      <rect x="34" y="22" width="4" height="4" fill="#8888A0" />
      <rect x="30" y="26" width="4" height="4" fill="#8888A0" />
      <rect x="30" y="34" width="4" height="4" fill="#8888A0" />
      {/* Easel bar */}
      <rect x="10" y="42" width="44" height="4" fill="#8B4513" />
    </svg>
  );
}
