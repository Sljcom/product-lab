import clsx from 'clsx';

interface RecipeVaultLogoProps {
  className?: string;
  showText?: boolean;
}

export function RecipeVaultLogo({ className, showText = true }: RecipeVaultLogoProps) {
  return (
    <div className={clsx('inline-flex items-center gap-2.5', className)}>
      {/* Logo mark -- open book with heart bookmark */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-8 h-8 shrink-0"
        aria-hidden="true"
      >
        {/* Book cover background */}
        <rect x="3" y="6" width="34" height="28" rx="3" fill="#FFF7ED" />

        {/* Left page */}
        <path
          d="M5 8C5 7.44772 5.44772 7 6 7H19V33H6C5.44772 33 5 32.5523 5 32V8Z"
          fill="white"
          stroke="#C2410C"
          strokeWidth="1.5"
        />

        {/* Right page */}
        <path
          d="M21 7H34C34.5523 7 35 7.44772 35 8V32C35 32.5523 34.5523 33 34 33H21V7Z"
          fill="white"
          stroke="#C2410C"
          strokeWidth="1.5"
        />

        {/* Spine */}
        <line x1="20" y1="7" x2="20" y2="33" stroke="#C2410C" strokeWidth="2" />

        {/* Left page lines */}
        <line x1="8" y1="13" x2="16" y2="13" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />
        <line x1="8" y1="17" x2="15" y2="17" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />
        <line x1="8" y1="21" x2="14" y2="21" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />

        {/* Right page lines */}
        <line x1="24" y1="13" x2="32" y2="13" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />
        <line x1="24" y1="17" x2="31" y2="17" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />
        <line x1="24" y1="21" x2="30" y2="21" stroke="#E8E6DF" strokeWidth="1" strokeLinecap="round" />

        {/* Heart bookmark at top center */}
        <path
          d="M20 4C18.5 2 16.5 2 15.5 3.5C14.5 5 15.5 7 20 10C24.5 7 25.5 5 24.5 3.5C23.5 2 21.5 2 20 4Z"
          fill="#C2410C"
        />

        {/* Subtle bottom curve for open feel */}
        <path
          d="M5 32.5C5 31 12 30 20 30C28 30 35 31 35 32.5"
          stroke="#C2410C"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
          opacity="0.3"
        />
      </svg>

      {/* Wordmark */}
      {showText && (
        <span className="flex items-baseline gap-0.5 select-none">
          <span className="font-serif font-bold text-brand-accent text-lg leading-none tracking-tight">
            Recipe
          </span>
          <span className="font-sans font-medium text-brand-text text-lg leading-none tracking-tight">
            Vault
          </span>
        </span>
      )}
    </div>
  );
}
