interface LogoProps {
  className?: string;
  showText?: boolean;
}

function Logo({ className = "h-8", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <LogoMark className="h-full" />
      {showText && (
        <span className="font-heading font-extrabold tracking-tight text-xl">
          <span className="text-text-bright">Beat</span>
          <span className="text-violet">Drop</span>
        </span>
      )}
    </div>
  );
}

interface LogoMarkProps {
  className?: string;
}

function LogoMark({ className = "h-8" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* 3x3 grid of rounded squares */}
      <rect x="2" y="2" width="8" height="8" rx="2" fill="#1A1F30" />
      <rect x="12" y="2" width="8" height="8" rx="2" fill="#1A1F30" />
      <rect x="22" y="2" width="8" height="8" rx="2" fill="#EC4899" />
      <rect x="2" y="12" width="8" height="8" rx="2" fill="#06B6D4" />
      <rect x="12" y="12" width="8" height="8" rx="2" fill="#8B5CF6" />
      <rect x="22" y="12" width="8" height="8" rx="2" fill="#1A1F30" />
      <rect x="2" y="22" width="8" height="8" rx="2" fill="#1A1F30" />
      {/* Bottom center: the "drop" shape */}
      <path
        d="M16 22C16 22 12 25.5 12 27.5C12 29.7 13.8 30 16 30C18.2 30 20 29.7 20 27.5C20 25.5 16 22 16 22Z"
        fill="#8B5CF6"
      />
      <rect x="22" y="22" width="8" height="8" rx="2" fill="#84CC16" />
    </svg>
  );
}

export { LogoMark };
export default Logo;
