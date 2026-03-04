interface EmptyWalletProps {
  className?: string;
}

export function EmptyWallet({ className = "size-32" }: EmptyWalletProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wallet body */}
      <rect x="35" y="65" width="130" height="85" rx="12" fill="var(--color-border)" />
      <rect x="35" y="65" width="130" height="85" rx="12" stroke="var(--color-text-muted)" strokeWidth="2" />
      {/* Wallet flap */}
      <path
        d="M35 77C35 70.373 40.373 65 47 65H153C159.627 65 165 70.373 165 77V85H35V77Z"
        fill="var(--color-primary-100)"
        stroke="var(--color-primary-400)"
        strokeWidth="2"
      />
      {/* Card slot */}
      <rect x="110" y="95" width="40" height="30" rx="6" fill="var(--color-surface)" stroke="var(--color-border-hover)" strokeWidth="1.5" />
      {/* Coin 1 */}
      <circle cx="60" cy="115" r="12" fill="var(--color-warning-400)" opacity="0.4" />
      <text x="60" y="119" textAnchor="middle" fontSize="10" fill="var(--color-warning-600)" fontFamily="var(--font-mono)">$</text>
      {/* Wind lines */}
      <path d="M80 48 Q95 42, 110 48" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.3" />
      <path d="M90 38 Q105 32, 120 38" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.2" />
      <path d="M85 55 Q100 49, 115 55" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
      {/* Open flap indication */}
      <path d="M50 65 V55 Q50 48, 57 48 H143 Q150 48, 150 55 V65" stroke="var(--color-primary-400)" strokeWidth="1.5" strokeDasharray="4 3" opacity="0.4" />
    </svg>
  );
}
