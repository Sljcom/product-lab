export function EmptyGroupIllustration({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Background warm oval */}
      <ellipse cx="100" cy="130" rx="80" ry="12" fill="#E8E4DE" opacity="0.5" />

      {/* Figure sitting — abstract shape */}
      <ellipse cx="100" cy="110" rx="18" ry="10" fill="#4A7C59" opacity="0.2" />
      {/* Body */}
      <rect x="88" y="80" width="24" height="32" rx="12" fill="#4A7C59" opacity="0.4" />
      {/* Head */}
      <circle cx="100" cy="68" r="14" fill="#6B9FCC" opacity="0.5" />

      {/* Phone in hand */}
      <rect x="104" y="90" width="10" height="16" rx="2" fill="#2D3142" opacity="0.6" />
      <rect x="105" y="92" width="8" height="10" rx="1" fill="#FAF7F2" opacity="0.8" />

      {/* Soft light rays around head */}
      <circle cx="100" cy="68" r="24" stroke="#F5C842" strokeWidth="1.5" opacity="0.25" strokeDasharray="4 6" />
      <circle cx="100" cy="68" r="34" stroke="#F5C842" strokeWidth="1" opacity="0.15" strokeDasharray="3 8" />

      {/* Message bubbles floating */}
      <rect x="20" y="50" width="40" height="16" rx="8" fill="#4A7C59" opacity="0.15" />
      <rect x="140" y="60" width="36" height="14" rx="7" fill="#6B9FCC" opacity="0.2" />
      <rect x="130" y="40" width="28" height="12" rx="6" fill="#F5C842" opacity="0.3" />

      {/* Dots for loading/waiting */}
      <circle cx="95" cy="148" r="3" fill="#7A7F88" opacity="0.4" />
      <circle cx="100" cy="150" r="3" fill="#7A7F88" opacity="0.6" />
      <circle cx="105" cy="148" r="3" fill="#7A7F88" opacity="0.4" />
    </svg>
  );
}
