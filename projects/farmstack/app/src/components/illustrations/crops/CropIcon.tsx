import type { CropType } from "@/types/game";

interface CropIconProps {
  crop: CropType;
  size?: number;
  className?: string;
}

export function CropIcon({ crop, size = 32, className = "" }: CropIconProps) {
  const icons: Record<CropType, React.ReactNode> = {
    carrot: (
      <>
        {/* Carrot body */}
        <path d="M22 14 Q28 20 24 32 Q20 38 18 38 Q16 38 14 32 Q10 20 16 14 Z" fill="#f5a623" />
        {/* Carrot tip */}
        <path d="M18 38 Q16 42 18 44 Q20 42 18 38" fill="#e08e0b" />
        {/* Leaves */}
        <path d="M18 14 Q14 6 10 8 Q12 12 18 14" fill="#3d9b40" />
        <path d="M18 14 Q18 4 22 6 Q22 10 18 14" fill="#3d9b40" />
        <path d="M18 14 Q22 6 26 8 Q24 12 18 14" fill="#2e7d31" />
      </>
    ),
    tomato: (
      <>
        {/* Stem + leaves */}
        <path d="M22 12 Q22 8 20 6 Q18 8 22 12" fill="#3d9b40" />
        <path d="M22 12 Q26 8 28 10 Q26 14 22 12" fill="#3d9b40" />
        <path d="M22 12 Q18 8 16 10 Q18 14 22 12" fill="#2e7d31" />
        {/* Tomato body */}
        <circle cx="22" cy="26" r="14" fill="#e53935" />
        {/* Highlight */}
        <ellipse cx="17" cy="20" rx="4" ry="3" fill="#ef9a9a" opacity="0.6" />
      </>
    ),
    wheat: (
      <>
        {/* Main stem */}
        <line x1="22" y1="44" x2="22" y2="8" stroke="#8b6347" strokeWidth="2.5" strokeLinecap="round" />
        {/* Wheat grains */}
        <ellipse cx="22" cy="10" rx="4" ry="5" fill="#fdd835" />
        <ellipse cx="17" cy="14" rx="3.5" ry="5" fill="#fdd835" transform="rotate(-20 17 14)" />
        <ellipse cx="27" cy="14" rx="3.5" ry="5" fill="#fdd835" transform="rotate(20 27 14)" />
        <ellipse cx="15" cy="20" rx="3" ry="4.5" fill="#f9a825" transform="rotate(-30 15 20)" />
        <ellipse cx="29" cy="20" rx="3" ry="4.5" fill="#f9a825" transform="rotate(30 29 20)" />
        {/* Side stalks */}
        <line x1="22" y1="36" x2="14" y2="28" stroke="#8b6347" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="36" x2="30" y2="28" stroke="#8b6347" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
    strawberry: (
      <>
        {/* Leaves */}
        <path d="M22 12 Q18 6 14 8 Q16 13 22 12" fill="#3d9b40" />
        <path d="M22 12 Q22 5 26 6 Q25 11 22 12" fill="#3d9b40" />
        <path d="M22 12 Q26 6 30 8 Q28 13 22 12" fill="#2e7d31" />
        {/* Berry body */}
        <path d="M10 20 Q10 10 22 12 Q34 10 34 20 Q34 34 22 42 Q10 34 10 20 Z" fill="#e91e63" />
        {/* Seeds */}
        <circle cx="18" cy="22" r="1.2" fill="#fce4ec" />
        <circle cx="26" cy="22" r="1.2" fill="#fce4ec" />
        <circle cx="22" cy="30" r="1.2" fill="#fce4ec" />
        <circle cx="16" cy="30" r="1.2" fill="#fce4ec" />
        <circle cx="28" cy="30" r="1.2" fill="#fce4ec" />
        {/* Highlight */}
        <ellipse cx="17" cy="18" rx="3" ry="2.5" fill="#f48fb1" opacity="0.5" />
      </>
    ),
    corn: (
      <>
        {/* Husk leaves */}
        <path d="M22 8 Q14 14 16 32 Q18 26 22 24 Z" fill="#3d9b40" />
        <path d="M22 8 Q30 14 28 32 Q26 26 22 24 Z" fill="#2e7d31" />
        {/* Corn cob */}
        <rect x="17" y="24" width="10" height="18" rx="5" fill="#fdd835" />
        {/* Corn kernels */}
        <circle cx="20" cy="28" r="1.8" fill="#f9a825" />
        <circle cx="24" cy="28" r="1.8" fill="#f9a825" />
        <circle cx="20" cy="33" r="1.8" fill="#f9a825" />
        <circle cx="24" cy="33" r="1.8" fill="#f9a825" />
        <circle cx="20" cy="38" r="1.8" fill="#f9a825" />
        <circle cx="24" cy="38" r="1.8" fill="#f9a825" />
        {/* Silk */}
        <path d="M22 24 Q24 18 26 14" stroke="#fdd835" strokeWidth="1" fill="none" />
        <path d="M22 24 Q22 18 23 14" stroke="#fdd835" strokeWidth="1" fill="none" />
        <path d="M22 24 Q20 18 18 14" stroke="#c8b400" strokeWidth="1" fill="none" />
        {/* Husk tip */}
        <path d="M17 24 Q14 20 16 16 Q18 20 17 24" fill="#4caf50" />
        <path d="M27 24 Q30 20 28 16 Q26 20 27 24" fill="#4caf50" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 44 48"
      width={size}
      height={size}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label={crop}
      role="img"
    >
      {icons[crop]}
    </svg>
  );
}
