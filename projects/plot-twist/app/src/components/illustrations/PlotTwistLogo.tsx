import clsx from "clsx";

interface PlotTwistLogoProps {
  className?: string;
  showWordmark?: boolean;
}

function PlotTwistLogo({ className = "h-8", showWordmark = true }: PlotTwistLogoProps) {
  return (
    <div className={clsx("flex items-center gap-2", className)} role="img" aria-label="PlotTwist logo">
      <svg viewBox="0 0 32 32" className="h-full aspect-square" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" stroke="url(#logo-grad)" strokeWidth="2" />
        <path
          d="M10 20C10 20 13 10 16 10C19 10 16 22 19 22C22 22 22 14 22 14"
          stroke="url(#logo-grad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="10" cy="20" r="2" fill="#7C3AED" />
        <circle cx="22" cy="14" r="2" fill="#EC4899" />
      </svg>
      {showWordmark && (
        <span className="font-heading font-bold text-lg tracking-tight">
          <span className="text-violet-400">Plot</span>
          <span className="text-pink-500">Twist</span>
        </span>
      )}
    </div>
  );
}

export default PlotTwistLogo;
