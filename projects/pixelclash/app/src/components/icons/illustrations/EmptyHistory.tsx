export function EmptyHistory() {
  return (
    <div className="flex flex-col items-center gap-6 py-12">
      <svg width="120" height="100" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
        {/* Sheathed cyan sword */}
        <rect x="8" y="8" width="4" height="24" fill="#00E5FF" opacity="0.6" />
        <rect x="6" y="30" width="8" height="4" fill="#00C8E0" opacity="0.6" />
        <rect x="8" y="34" width="4" height="12" fill="#1E1E2A" />
        <rect x="6" y="46" width="8" height="4" fill="#2A2A3A" />
        {/* Sheathed magenta sword */}
        <rect x="52" y="8" width="4" height="24" fill="#FF2D7B" opacity="0.6" />
        <rect x="50" y="30" width="8" height="4" fill="#CC2460" opacity="0.6" />
        <rect x="52" y="34" width="4" height="12" fill="#1E1E2A" />
        <rect x="50" y="46" width="8" height="4" fill="#2A2A3A" />
        {/* ZZZ sleep */}
        <rect x="26" y="20" width="12" height="4" fill="#555566" />
        <rect x="30" y="24" width="4" height="4" fill="#555566" />
        <rect x="26" y="28" width="12" height="4" fill="#555566" />
        <rect x="22" y="14" width="8" height="3" fill="#555566" opacity="0.5" />
        <rect x="25" y="17" width="3" height="3" fill="#555566" opacity="0.5" />
        <rect x="22" y="20" width="8" height="3" fill="#555566" opacity="0.5" />
      </svg>
      <div className="text-center">
        <p className="font-pixel text-xs text-ash mb-2">No battles yet</p>
        <p className="text-sm text-fog">Play a match to start your history</p>
      </div>
    </div>
  );
}
