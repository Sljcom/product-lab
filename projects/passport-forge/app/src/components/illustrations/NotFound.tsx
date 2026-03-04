interface NotFoundProps {
  className?: string;
}

function NotFoundIllustration({ className }: NotFoundProps) {
  return (
    <svg viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Broken QR code reassembling */}
      {/* Top-left fragment */}
      <g transform="translate(60, 40) rotate(-8, 30, 30)">
        <rect width="50" height="50" rx="4" stroke="#1B4965" strokeWidth="2" fill="none" opacity="0.6" />
        <rect x="8" y="8" width="14" height="14" rx="2" fill="#1B4965" opacity="0.3" />
        <rect x="28" y="8" width="6" height="6" fill="#1B4965" opacity="0.3" />
        <rect x="8" y="28" width="6" height="6" fill="#1B4965" opacity="0.3" />
      </g>

      {/* Top-right fragment */}
      <g transform="translate(130, 35) rotate(5, 25, 25)">
        <rect width="50" height="50" rx="4" stroke="#1B4965" strokeWidth="2" fill="none" opacity="0.6" />
        <rect x="28" y="8" width="14" height="14" rx="2" fill="#1B4965" opacity="0.3" />
        <rect x="8" y="8" width="6" height="6" fill="#1B4965" opacity="0.3" />
        <rect x="8" y="28" width="6" height="6" fill="#1B4965" opacity="0.3" />
      </g>

      {/* Bottom fragment */}
      <g transform="translate(90, 110) rotate(3, 30, 25)">
        <rect width="60" height="45" rx="4" stroke="#1B4965" strokeWidth="2" fill="none" opacity="0.6" />
        <rect x="8" y="8" width="14" height="14" rx="2" fill="#1B4965" opacity="0.3" />
        <rect x="38" y="8" width="14" height="14" rx="2" fill="#1B4965" opacity="0.3" />
        <rect x="20" y="28" width="6" height="6" fill="#1B4965" opacity="0.3" />
      </g>

      {/* Animated connection lines */}
      <path d="M105 85L115 110" stroke="#62B6CB" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />
      <path d="M140 80L130 110" stroke="#62B6CB" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.5" />

      {/* Sparks suggesting reassembly */}
      <circle cx="120" cy="95" r="3" fill="#CAA53D" opacity="0.6" />
      <circle cx="112" cy="100" r="2" fill="#CAA53D" opacity="0.4" />
      <circle cx="128" cy="100" r="2" fill="#CAA53D" opacity="0.4" />

      {/* 404 text */}
      <text x="120" y="185" textAnchor="middle" fill="#1B4965" fontSize="14" fontWeight="600" opacity="0.5">
        404
      </text>
    </svg>
  );
}

export default NotFoundIllustration;
