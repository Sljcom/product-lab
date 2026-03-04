interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      {/* Icon mark: 2x2 color grid inside rounded square */}
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto"
        aria-hidden="true"
      >
        <rect width="32" height="32" rx="8" fill="#2D1B69" />
        <rect x="7" y="7" width="7" height="7" rx="2" fill="#F06449" />
        <rect x="18" y="7" width="7" height="7" rx="2" fill="#F5C842" />
        <rect x="7" y="18" width="7" height="7" rx="2" fill="#FAF8F5" opacity="0.8" />
        <rect x="18" y="18" width="7" height="7" rx="2" fill="#3A7D44" />
      </svg>

      {showText && (
        <span
          className="font-serif font-normal text-obsidian leading-none"
          style={{ fontSize: "inherit" }}
        >
          Palette
          <span className="text-plum-800 font-sans font-bold">Snap</span>
        </span>
      )}
    </div>
  );
}
