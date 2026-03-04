import clsx from "clsx";

interface LinkDropLogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function LinkDropLogo({
  className,
  showWordmark = true,
}: LinkDropLogoProps) {
  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 32 32"
        className="size-8 shrink-0"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="drop-grad" x1="16" y1="2" x2="16" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        {/* Droplet shape */}
        <path
          d="M16 2C16 2 6 14 6 20a10 10 0 0020 0C26 14 16 2 16 2z"
          fill="url(#drop-grad)"
        />
        {/* Chain link symbol inside */}
        <path
          d="M13 17.5a2.5 2.5 0 010-3.54l1.77-1.77a2.5 2.5 0 013.54 0"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M19 14.5a2.5 2.5 0 010 3.54l-1.77 1.77a2.5 2.5 0 01-3.54 0"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />
        <line
          x1="14.5"
          y1="17.5"
          x2="17.5"
          y2="14.5"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      {showWordmark && (
        <span className="font-heading text-xl font-bold text-text-primary">
          Link<span className="text-primary-500">Drop</span>
        </span>
      )}
    </div>
  );
}
