function NotFound() {
  return (
    <svg
      viewBox="0 0 240 200"
      className="mx-auto mb-8 w-48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Broken headphone */}
      <path
        d="M60 100C60 72 82 50 120 50C158 50 180 72 180 100"
        stroke="#334155"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Left ear cup */}
      <rect x="44" y="98" width="22" height="36" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="2" />
      {/* Right ear cup (broken/tilted) */}
      <rect
        x="174" y="98" width="22" height="36" rx="8"
        fill="#1E293B" stroke="#F59E0B" strokeWidth="2"
        transform="rotate(15, 185, 116)"
      />
      {/* Crack lines */}
      <path d="M162 60 L148 80 L158 75 L144 100" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Sound waves - fading */}
      <path d="M96 130 Q90 122 90 116 Q90 110 96 104" stroke="#475569" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M144 130 Q150 122 150 116 Q150 110 144 104" stroke="#475569" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* 404 text */}
      <text
        x="120" y="175"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="400"
        fontSize="22"
        fill="#475569"
        textAnchor="middle"
        letterSpacing="4"
      >
        404
      </text>
    </svg>
  );
}

export default NotFound;
