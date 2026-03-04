interface EmptyOrdersIllustrationProps {
  className?: string;
}

export function EmptyOrdersIllustration({ className }: EmptyOrdersIllustrationProps) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Package box */}
      <rect
        x="55"
        y="50"
        width="90"
        height="70"
        rx="4"
        fill="#dbeafe"
        stroke="#93c5fd"
        strokeWidth="2"
      />
      {/* Box lid */}
      <path
        d="M50 50L100 35L150 50"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeLinejoin="round"
        fill="#eff6ff"
      />
      {/* Box tape/center line */}
      <line
        x1="100"
        y1="35"
        x2="100"
        y2="120"
        stroke="#93c5fd"
        strokeWidth="2"
        strokeDasharray="5 4"
        opacity="0.5"
      />
      {/* T-shirt peeking out of box */}
      <path
        d="M82 52L89 46H111L118 52L114 56V70H86V56L82 52Z"
        fill="none"
        stroke="#60a5fa"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeDasharray="4 3"
        opacity="0.4"
      />
      {/* Clock icon (waiting for orders) */}
      <circle
        cx="155"
        cy="40"
        r="14"
        fill="white"
        stroke="#93c5fd"
        strokeWidth="2"
      />
      <line
        x1="155"
        y1="33"
        x2="155"
        y2="40"
        stroke="#3b82f6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="155"
        y1="40"
        x2="161"
        y2="43"
        stroke="#3b82f6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Small decorative dots */}
      <circle cx="42" cy="80" r="2" fill="#93c5fd" opacity="0.3" />
      <circle cx="165" cy="100" r="1.5" fill="#93c5fd" opacity="0.25" />
      {/* Shadow under box */}
      <ellipse
        cx="100"
        cy="130"
        rx="50"
        ry="5"
        fill="#93c5fd"
        opacity="0.15"
      />
    </svg>
  );
}
