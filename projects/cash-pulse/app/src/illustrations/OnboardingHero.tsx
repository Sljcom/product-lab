interface OnboardingHeroProps {
  className?: string;
}

export function OnboardingHero({ className = "size-40" }: OnboardingHeroProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chart bars background */}
      <rect x="30" y="140" width="20" height="40" rx="4" fill="var(--color-success-400)" opacity="0.3" />
      <rect x="60" y="120" width="20" height="60" rx="4" fill="var(--color-success-400)" opacity="0.4" />
      <rect x="90" y="100" width="20" height="80" rx="4" fill="var(--color-success-400)" opacity="0.5" />
      <rect x="120" y="80" width="20" height="100" rx="4" fill="var(--color-success-500)" opacity="0.6" />
      <rect x="150" y="60" width="20" height="120" rx="4" fill="var(--color-success-500)" opacity="0.8" />
      {/* Rising trend line */}
      <path d="M40 155 L70 140 L100 120 L130 95 L160 70" stroke="var(--color-primary-600)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Arrow up at end */}
      <path d="M155 60 L160 70 L165 60" stroke="var(--color-primary-600)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M160 70 V55" stroke="var(--color-primary-600)" strokeWidth="2.5" strokeLinecap="round" />
      {/* Sparkle decorations */}
      <circle cx="160" cy="45" r="3" fill="var(--color-warning-400)" />
      <circle cx="172" cy="55" r="2" fill="var(--color-warning-400)" opacity="0.6" />
      <circle cx="148" cy="38" r="1.5" fill="var(--color-primary-400)" opacity="0.5" />
      {/* Base line */}
      <line x1="25" y1="180" x2="175" y2="180" stroke="var(--color-border)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
