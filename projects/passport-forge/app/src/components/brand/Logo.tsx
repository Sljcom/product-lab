import clsx from "clsx";

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: { icon: 24, text: "text-base" },
  md: { icon: 32, text: "text-lg" },
  lg: { icon: 40, text: "text-xl" },
};

function Logo({ className, showText = true, size = "md" }: LogoProps) {
  const s = sizeMap[size];

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Shield shape */}
        <path
          d="M20 2L4 10V20C4 30 20 38 20 38C20 38 36 30 36 20V10L20 2Z"
          stroke="#1B4965"
          strokeWidth="2.5"
          fill="none"
          strokeLinejoin="round"
        />
        {/* Anvil base */}
        <path
          d="M12 26H28"
          stroke="#1B4965"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M14 26V22H26V26"
          stroke="#1B4965"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Anvil top */}
        <path
          d="M16 22V18C16 16.8954 16.8954 16 18 16H22C23.1046 16 24 16.8954 24 18V22"
          stroke="#1B4965"
          strokeWidth="1.5"
          fill="none"
        />
        {/* Spark */}
        <circle cx="20" cy="12" r="1.5" fill="#CAA53D" />
        <path
          d="M20 9V10.5M17.5 12H19M21 12H23M18 10L19 11M22 10L21 11"
          stroke="#CAA53D"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      {showText && (
        <span className={clsx("tracking-tight", s.text)}>
          <span className="font-serif text-forge-blue">Passport</span>
          <span className="font-sans font-bold text-forge-blue">Forge</span>
        </span>
      )}
    </div>
  );
}

export default Logo;
