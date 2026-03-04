interface SoundShelfLogoProps {
  className?: string;
  iconOnly?: boolean;
}

function SoundShelfLogo({ className = "h-8", iconOnly = false }: SoundShelfLogoProps) {
  if (iconOnly) {
    return (
      <svg
        viewBox="0 0 32 32"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="SoundShelf"
      >
        {/* Waveform bars */}
        <rect x="4" y="12" width="4" height="12" rx="2" fill="#F59E0B" />
        <rect x="10" y="6" width="4" height="18" rx="2" fill="#F59E0B" />
        <rect x="16" y="9" width="4" height="15" rx="2" fill="#F59E0B" opacity="0.8" />
        <rect x="22" y="14" width="4" height="10" rx="2" fill="#F59E0B" opacity="0.6" />
        {/* Shelf line */}
        <rect x="2" y="25" width="28" height="2.5" rx="1.25" fill="#F59E0B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 36"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="SoundShelf"
    >
      {/* Icon */}
      <rect x="0" y="7" width="5" height="14" rx="2.5" fill="#F59E0B" />
      <rect x="7" y="2" width="5" height="19" rx="2.5" fill="#F59E0B" />
      <rect x="14" y="5" width="5" height="16" rx="2.5" fill="#F59E0B" opacity="0.8" />
      <rect x="21" y="10" width="5" height="11" rx="2.5" fill="#F59E0B" opacity="0.6" />
      <rect x="0" y="23" width="26" height="3" rx="1.5" fill="#F59E0B" />

      {/* Wordmark */}
      <text
        x="34"
        y="25"
        fontFamily="Space Grotesk, system-ui, sans-serif"
        fontWeight="700"
        fontSize="20"
        fill="#F8FAFC"
        letterSpacing="-0.5"
      >
        SoundShelf
      </text>
    </svg>
  );
}

export default SoundShelfLogo;
