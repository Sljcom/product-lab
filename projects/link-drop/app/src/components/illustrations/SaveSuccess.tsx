interface SaveSuccessProps {
  className?: string;
}

export function SaveSuccess({ className }: SaveSuccessProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="success-grad" x1="40" y1="5" x2="40" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      {/* Droplet */}
      <path
        d="M40 5C40 5 15 30 15 45a25 25 0 0050 0C65 30 40 5 40 5z"
        fill="url(#success-grad)"
      />
      {/* Checkmark */}
      <path
        d="M28 44l8 8 16-16"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
