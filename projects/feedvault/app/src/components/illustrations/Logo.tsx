import { cn } from "@/lib/utils";

interface LogoProps {
  size?: number;
  className?: string;
}

function Logo({ size = 32, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="FeedVault logo"
    >
      {/* Shield shape */}
      <path
        d="M16 2L4 7v9c0 7 5.4 12.5 12 14 6.6-1.5 12-7 12-14V7L16 2z"
        fill="#4338CA"
      />
      {/* RSS arcs from bottom-left */}
      <circle cx="10" cy="22" r="2" fill="white" />
      <path
        d="M10 18a6 6 0 0 1 6 6"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M10 14a10 10 0 0 1 10 10"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.6"
      />
    </svg>
  );
}

interface LogoWithTextProps {
  size?: number;
  className?: string;
}

function LogoWithText({ size = 32, className }: LogoWithTextProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Logo size={size} />
      <span
        className="font-semibold text-gray-900"
        style={{ fontSize: size * 0.6, lineHeight: 1 }}
      >
        FeedVault
      </span>
    </div>
  );
}

export { Logo, LogoWithText };
export type { LogoProps };
