interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'full' | 'icon';
}

export function PromptbookLogo({ size = 'md', variant = 'full' }: LogoProps) {
  const iconSize = size === 'sm' ? 24 : size === 'md' ? 32 : 40;
  const textSize = size === 'sm' ? 'text-base' : size === 'md' ? 'text-xl' : 'text-2xl';

  const icon = (
    <svg
      width={iconSize}
      height={iconSize}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="8" fill="#8B5CF6" />
      <path
        d="M9 12L13 16L9 20"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 20H23"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === 'icon') return icon;

  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className={`font-heading font-bold text-pb-heading ${textSize}`}>
        Promptbook
      </span>
    </div>
  );
}
