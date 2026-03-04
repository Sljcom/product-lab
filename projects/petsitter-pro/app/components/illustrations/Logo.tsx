import { clsx } from "clsx";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

export default function Logo({ className, size = "md", showWordmark = true }: LogoProps) {
  const markSize = { sm: 24, md: 32, lg: 44 }[size];
  const textClass = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
  }[size];

  return (
    <div className={clsx("inline-flex items-center gap-2", className)}>
      {/* Paw + Calendar mark */}
      <svg
        width={markSize}
        height={markSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Calendar base */}
        <rect x="4" y="8" width="32" height="28" rx="5" fill="#2D8C7C" />
        <rect x="4" y="14" width="32" height="22" rx="3" fill="#F0FAF8" />
        {/* Calendar header accent */}
        <rect x="4" y="8" width="32" height="8" rx="4" fill="#2D8C7C" />
        {/* Paw print */}
        {/* Main pad */}
        <ellipse cx="20" cy="27" rx="5.5" ry="4" fill="#2D8C7C" />
        {/* Top toe pads */}
        <ellipse cx="14.5" cy="22.5" rx="2" ry="2.5" fill="#2D8C7C" />
        <ellipse cx="18.2" cy="20.8" rx="2" ry="2.5" fill="#2D8C7C" />
        <ellipse cx="21.8" cy="20.8" rx="2" ry="2.5" fill="#2D8C7C" />
        <ellipse cx="25.5" cy="22.5" rx="2" ry="2.5" fill="#2D8C7C" />
        {/* Calendar binding marks */}
        <rect x="13" y="5" width="3" height="6" rx="1.5" fill="#1A5C52" />
        <rect x="24" y="5" width="3" height="6" rx="1.5" fill="#1A5C52" />
      </svg>
      {showWordmark && (
        <span className={clsx("font-bold leading-none", textClass)}>
          <span className="text-warm-900">PetSitter</span>
          <span className="text-teal"> Pro</span>
        </span>
      )}
    </div>
  );
}
