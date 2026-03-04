interface EmptyStateIllustrationProps {
  className?: string;
}

function EmptyStateIllustration({
  className = "h-24 w-24",
}: EmptyStateIllustrationProps) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none">
      {/* Chart frame */}
      <rect
        x="20"
        y="20"
        width="80"
        height="60"
        rx="6"
        stroke="var(--color-border)"
        strokeWidth="2"
        fill="var(--color-surface)"
      />
      {/* Empty chart lines */}
      <line
        x1="30"
        y1="40"
        x2="90"
        y2="40"
        stroke="var(--color-border)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="30"
        y1="55"
        x2="90"
        y2="55"
        stroke="var(--color-border)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line
        x1="30"
        y1="70"
        x2="90"
        y2="70"
        stroke="var(--color-border)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      {/* Smiling clock */}
      <circle
        cx="60"
        cy="95"
        r="16"
        fill="var(--color-surface)"
        stroke="var(--color-primary)"
        strokeWidth="2"
      />
      <circle cx="54" cy="92" r="2" fill="var(--color-primary)" />
      <circle cx="66" cy="92" r="2" fill="var(--color-primary)" />
      <path
        d="M54 100 Q60 105 66 100"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Clock hands */}
      <line
        x1="60"
        y1="95"
        x2="60"
        y2="86"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <line
        x1="60"
        y1="95"
        x2="68"
        y2="95"
        stroke="var(--color-primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default EmptyStateIllustration;
