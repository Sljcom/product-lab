import clsx from "clsx";

interface LogoProps {
  size?: "sm" | "md" | "lg";
  iconOnly?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: "h-6",
  md: "h-8",
  lg: "h-10",
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Abstract pen-checkmark icon */}
      {/* Checkmark stroke formed by a stylized pen */}
      <path
        d="M8 22L16 30L32 10"
        stroke="#0D9488"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      {/* Pen nib detail at the end of the stroke */}
      <path
        d="M32 10L35 5L30 8Z"
        fill="#0D9488"
      />
      {/* Small pen body line */}
      <line
        x1="33.5"
        y1="7.5"
        x2="37"
        y2="3"
        stroke="#0F766E"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function Logo({ size = "md", iconOnly = false, className }: LogoProps) {
  if (iconOnly) {
    return <LogoMark className={clsx(sizeClasses[size], className)} />;
  }

  return (
    <svg
      viewBox="0 0 220 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={clsx(sizeClasses[size], className)}
    >
      {/* Icon mark */}
      <path
        d="M8 22L16 30L32 10"
        stroke="#0D9488"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M32 10L35 5L30 8Z"
        fill="#0D9488"
      />
      <line
        x1="33.5"
        y1="7.5"
        x2="37"
        y2="3"
        stroke="#0F766E"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* "Contract" text in near-black */}
      <text
        x="46"
        y="28"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill="#0F172A"
        letterSpacing="-0.02em"
      >
        Contract
      </text>

      {/* "Snap" text in teal */}
      <text
        x="148"
        y="28"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="22"
        fill="#0D9488"
        letterSpacing="-0.02em"
      >
        Snap
      </text>
    </svg>
  );
}
