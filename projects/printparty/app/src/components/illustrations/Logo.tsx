import { clsx } from "clsx";

interface PrintPartyLogoProps {
  size?: "sm" | "md" | "lg";
  variant?: "full" | "icon" | "wordmark";
  className?: string;
}

export function PrintPartyLogo({
  size = "md",
  variant = "full",
  className,
}: PrintPartyLogoProps) {
  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-3xl",
  };

  const iconSizes = {
    sm: 20,
    md: 24,
    lg: 36,
  };

  const iconSize = iconSizes[size];

  return (
    <div className={clsx("flex items-center gap-2", className)}>
      {variant !== "wordmark" && (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          {/* Confetti burst icon */}
          <rect x="13" y="2" width="6" height="4" rx="1.5" fill="#F4623A" transform="rotate(-20 16 4)" />
          <rect x="24" y="8" width="4" height="6" rx="1.5" fill="#F9A8C9" transform="rotate(35 26 11)" />
          <rect x="22" y="22" width="5" height="3" rx="1.5" fill="#FCD34D" transform="rotate(60 24.5 23.5)" />
          <rect x="6" y="20" width="4" height="6" rx="1.5" fill="#7CAE8F" transform="rotate(-45 8 23)" />
          <rect x="3" y="8" width="5" height="3" rx="1.5" fill="#93C5FD" transform="rotate(15 5.5 9.5)" />
          <circle cx="16" cy="16" r="4" fill="#F4623A" />
          <circle cx="16" cy="16" r="2.5" fill="#FEFAF5" />
        </svg>
      )}
      {variant !== "icon" && (
        <span
          className={clsx(
            "font-heading font-bold text-brand-charcoal tracking-tight",
            textSizes[size]
          )}
        >
          Print<span className="text-brand-coral">Party</span>
        </span>
      )}
    </div>
  );
}
