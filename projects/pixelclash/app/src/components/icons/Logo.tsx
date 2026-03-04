import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "wordmark" | "icon";
  /** Named size or pixel number */
  size?: "sm" | "md" | "lg" | number;
  className?: string;
}

function PixelSwordIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ imageRendering: "pixelated" }}>
      {/* Cyan sword */}
      <rect x="4" y="4" width="4" height="4" fill="#00E5FF" />
      <rect x="8" y="8" width="4" height="4" fill="#00E5FF" />
      <rect x="12" y="12" width="4" height="4" fill="#00E5FF" />
      <rect x="2" y="8" width="8" height="4" fill="#00E5FF" /> {/* guard */}
      {/* Magenta sword (mirrored) */}
      <rect x="24" y="4" width="4" height="4" fill="#FF2D7B" />
      <rect x="20" y="8" width="4" height="4" fill="#FF2D7B" />
      <rect x="16" y="12" width="4" height="4" fill="#FF2D7B" />
      <rect x="22" y="8" width="8" height="4" fill="#FF2D7B" /> {/* guard */}
      {/* Sparkle at crossing */}
      <rect x="14" y="14" width="4" height="4" fill="#FFD700" />
      <rect x="12" y="16" width="2" height="2" fill="#FFD700" />
      <rect x="18" y="16" width="2" height="2" fill="#FFD700" />
      <rect x="15" y="12" width="2" height="2" fill="#FFD700" />
      <rect x="15" y="20" width="2" height="2" fill="#FFD700" />
    </svg>
  );
}

export function Logo({ variant = "full", size = "md", className }: LogoProps) {
  const namedSizes = { sm: 20, md: 28, lg: 40 };
  const iconSize = typeof size === "number" ? size : (namedSizes[size] ?? 28);
  const pixelTextSize = typeof size === "number"
    ? (size <= 20 ? "text-[8px]" : size <= 35 ? "text-[11px]" : "text-[16px]")
    : ({ sm: "text-[8px]", md: "text-[11px]", lg: "text-[16px]" }[size] ?? "text-[11px]");

  if (variant === "icon") return <PixelSwordIcon size={iconSize} />;

  if (variant === "wordmark") {
    return (
      <span className={cn("font-pixel", pixelTextSize, className)}>
        <span className="text-cyan">PIXEL</span>
        <span className="text-magenta">CLASH</span>
      </span>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <PixelSwordIcon size={iconSize} />
      <span className={cn("font-pixel", pixelTextSize)}>
        <span className="text-cyan">PIXEL</span>
        <span className="text-magenta">CLASH</span>
      </span>
    </div>
  );
}
