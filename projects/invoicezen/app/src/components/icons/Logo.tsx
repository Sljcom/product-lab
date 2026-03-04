import clsx from "clsx";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

function Logo({ size = "md", showText = true, className }: LogoProps) {
  const iconSize = { sm: 24, md: 32, lg: 40 }[size];

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Zen circle (enso) */}
        <path
          d="M20 4C11.163 4 4 11.163 4 20s7.163 16 16 16c5.036 0 9.533-2.327 12.462-5.962"
          stroke="#4338CA"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Invoice/document icon */}
        <rect
          x="13"
          y="11"
          width="14"
          height="18"
          rx="2"
          stroke="#1F2937"
          strokeWidth="1.5"
          fill="white"
        />
        <line x1="16" y1="16" x2="24" y2="16" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="20" x2="22" y2="20" stroke="#D1D5DB" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="24" x2="20" y2="24" stroke="#4338CA" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      {showText && (
        <span
          className={clsx("font-bold tracking-tight", {
            "text-lg": size === "sm",
            "text-xl": size === "md",
            "text-2xl": size === "lg",
          })}
        >
          <span className="text-gray-800">Invoice</span>
          <span className="text-primary-600">Zen</span>
        </span>
      )}
    </div>
  );
}

export { Logo };
