interface BrokenPiggyProps {
  className?: string;
}

export function BrokenPiggy({ className = "size-32" }: BrokenPiggyProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="100" cy="120" rx="55" ry="45" fill="var(--color-primary-100)" stroke="var(--color-primary-400)" strokeWidth="2" />
      {/* Crack */}
      <path d="M85 95 L90 110 L82 120 L92 132 L85 145" stroke="var(--color-danger-500)" strokeWidth="2" strokeLinecap="round" />
      {/* Snout */}
      <ellipse cx="148" cy="118" rx="12" ry="9" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      <circle cx="144" cy="116" r="2" fill="var(--color-primary-600)" />
      <circle cx="152" cy="116" r="2" fill="var(--color-primary-600)" />
      {/* Eye */}
      <circle cx="130" cy="105" r="4" fill="var(--color-text-primary)" />
      <circle cx="131" cy="104" r="1.5" fill="white" />
      {/* Sad eyebrow */}
      <path d="M124 98 L136 95" stroke="var(--color-text-primary)" strokeWidth="2" strokeLinecap="round" />
      {/* Ear */}
      <path d="M115 80 Q110 65, 125 72" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      {/* Legs */}
      <rect x="68" y="155" width="10" height="18" rx="4" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      <rect x="88" y="158" width="10" height="15" rx="4" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      <rect x="108" y="158" width="10" height="15" rx="4" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      <rect x="128" y="155" width="10" height="18" rx="4" fill="var(--color-primary-200)" stroke="var(--color-primary-400)" strokeWidth="1.5" />
      {/* Coin slot */}
      <rect x="92" y="74" width="20" height="4" rx="2" fill="var(--color-primary-600)" />
      {/* Scattered coins */}
      <circle cx="55" cy="170" r="6" fill="var(--color-warning-400)" opacity="0.5" />
      <circle cx="145" cy="175" r="5" fill="var(--color-warning-400)" opacity="0.4" />
      <circle cx="40" cy="160" r="4" fill="var(--color-warning-400)" opacity="0.3" />
    </svg>
  );
}
