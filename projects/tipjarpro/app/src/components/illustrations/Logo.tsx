import clsx from "clsx";

interface LogoProps {
  size?: number;
  className?: string;
  showWordmark?: boolean;
}

export default function Logo({
  size = 32,
  className,
  showWordmark = true,
}: LogoProps) {
  return (
    <div className={clsx("flex items-center gap-2.5", className)}>
      {/* Jar mark with upward arrow */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Jar body */}
        <rect x="6" y="13" width="20" height="15" rx="4" fill="#4F46E5" />
        {/* Jar neck */}
        <rect x="9" y="10" width="14" height="5" rx="2" fill="#4F46E5" />
        {/* Jar lid */}
        <rect x="7" y="8" width="18" height="4" rx="2" fill="#6366F1" />
        {/* Upward arrow (growth / conversion) */}
        <path
          d="M16 24V17M16 17L13 20M16 17L19 20"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showWordmark && (
        <span className="text-slate-900 font-display font-bold tracking-tight select-none">
          TipJar<span className="text-indigo-600">Pro</span>
        </span>
      )}
    </div>
  );
}
