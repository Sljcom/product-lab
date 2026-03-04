import { useId } from "react";

interface MerchMakerLogoProps {
  size?: number;
  className?: string;
}

export function MerchMakerLogo({ size = 32, className }: MerchMakerLogoProps) {
  const uid = useId();
  const brandId = `brand-gradient-${uid}`;
  const accentId = `accent-gradient-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* T-shirt silhouette */}
      <path
        d="M8 10L12 7H20L24 10L21 13V24H11V13L8 10Z"
        fill={`url(#${brandId})`}
        strokeLinejoin="round"
      />
      {/* T-shirt neckline */}
      <path
        d="M13 7C13 8.66 14.34 10 16 10C17.66 10 19 8.66 19 7"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Sparkle top-right */}
      <path
        d="M26 4L26.8 6.2L29 7L26.8 7.8L26 10L25.2 7.8L23 7L25.2 6.2L26 4Z"
        fill={`url(#${accentId})`}
      />
      {/* Sparkle bottom-left */}
      <path
        d="M5 20L5.5 21.5L7 22L5.5 22.5L5 24L4.5 22.5L3 22L4.5 21.5L5 20Z"
        fill={`url(#${accentId})`}
      />
      {/* Small sparkle */}
      <circle cx="28" cy="14" r="1" fill="#d946ef" opacity="0.7" />
      <defs>
        <linearGradient id={brandId} x1="8" y1="7" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#7c3aed" />
        </linearGradient>
        <linearGradient id={accentId} x1="23" y1="4" x2="29" y2="10" gradientUnits="userSpaceOnUse">
          <stop stopColor="#d946ef" />
          <stop offset="1" stopColor="#e879f9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
