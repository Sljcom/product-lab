import { cn } from "@/lib/utils";

interface TypeTownLogoProps {
  className?: string;
  showWordmark?: boolean;
}

function TypeTownLogo({ className = "h-8", showWordmark = true }: TypeTownLogoProps) {
  if (!showWordmark) {
    // Monogram only — "TT"
    return (
      <svg viewBox="0 0 40 40" className={cn(className)} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="40" height="40" rx="8" fill="#0F0F13" />
        <path
          d="M8 12h10v3h-3.5v13h-3V15H8v-3z"
          fill="#F2F2F7"
        />
        <path
          d="M22 12h10v3h-3.5v13h-3V15H22v-3z"
          fill="#7C6DFA"
        />
      </svg>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M4 8h10v3H10.5v13h-3V11H4V8z"
          fill="#F2F2F7"
        />
        <path
          d="M18 8h10v3H24.5v13h-3V11H18V8z"
          fill="#7C6DFA"
        />
      </svg>
      <span className="font-heading text-xl font-bold leading-none tracking-tight">
        <span className="text-brand-text">Type</span>
        <span className="text-brand-accent">Town</span>
      </span>
    </div>
  );
}

export default TypeTownLogo;
