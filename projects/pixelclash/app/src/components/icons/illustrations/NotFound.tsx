export function NotFoundIllustration() {
  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <svg width="160" height="140" viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
        {/* Pixel character body */}
        <rect x="34" y="20" width="12" height="12" fill="#8888A0" /> {/* head */}
        <rect x="36" y="24" width="4" height="2" fill="#0D0D12" /> {/* eyes */}
        <rect x="36" y="28" width="8" height="2" fill="#0D0D12" /> {/* mouth, confused */}
        <rect x="30" y="32" width="20" height="16" fill="#555566" /> {/* body */}
        <rect x="22" y="32" width="8" height="12" fill="#555566" /> {/* left arm */}
        <rect x="50" y="32" width="8" height="12" fill="#555566" /> {/* right arm */}
        <rect x="32" y="48" width="8" height="12" fill="#8888A0" /> {/* left leg */}
        <rect x="40" y="48" width="8" height="12" fill="#8888A0" /> {/* right leg */}
        {/* Map (upside down) */}
        <rect x="26" y="34" width="14" height="10" fill="#FFD700" opacity="0.8" transform="rotate(180 33 39)" />
        <rect x="28" y="36" width="10" height="6" fill="#FFB800" opacity="0.5" transform="rotate(180 33 39)" />
        {/* 4 0 4 pixel text */}
        <rect x="4" y="4" width="4" height="12" fill="#FF2D7B" opacity="0.7" />
        <rect x="4" y="4" width="8" height="4" fill="#FF2D7B" opacity="0.7" />
        <rect x="4" y="12" width="8" height="4" fill="#FF2D7B" opacity="0.7" />
        <rect x="16" y="4" width="12" height="4" fill="#00E5FF" opacity="0.7" />
        <rect x="16" y="4" width="4" height="12" fill="#00E5FF" opacity="0.7" />
        <rect x="24" y="4" width="4" height="12" fill="#00E5FF" opacity="0.7" />
        <rect x="16" y="12" width="12" height="4" fill="#00E5FF" opacity="0.7" />
        <rect x="36" y="4" width="4" height="12" fill="#FF2D7B" opacity="0.7" />
        <rect x="36" y="4" width="8" height="4" fill="#FF2D7B" opacity="0.7" />
        <rect x="36" y="12" width="8" height="4" fill="#FF2D7B" opacity="0.7" />
      </svg>
      <div className="text-center">
        <p className="font-pixel text-sm text-white mb-2">404</p>
        <p className="font-pixel text-xs text-ash mb-3">Page not found</p>
        <p className="text-sm text-fog">This pixel is lost in the void</p>
      </div>
    </div>
  );
}

// Alias for backwards compatibility
export const NotFound = NotFoundIllustration;
