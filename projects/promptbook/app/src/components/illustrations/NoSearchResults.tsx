export function NoSearchResults() {
  return (
    <svg
      width="160"
      height="140"
      viewBox="0 0 160 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ── Shadow ── */}
      <ellipse cx="72" cy="132" rx="40" ry="6" fill="#1C1A22" opacity="0.8" />

      {/* ── Document / page ── */}
      {/* Page drop shadow */}
      <rect x="34" y="22" width="72" height="90" rx="6" fill="#1C1A22" opacity="0.5" />
      {/* Page body */}
      <rect x="30" y="18" width="72" height="90" rx="6" fill="#252330" />
      <rect x="30" y="18" width="72" height="90" rx="6" stroke="#3D3A4A" strokeWidth="1.5" />

      {/* Folded corner top-right */}
      <path d="M90 18 L102 30 L90 30 Z" fill="#1C1A22" opacity="0.6" />
      <path d="M90 18 L102 18 L102 30 Z" fill="#2D2B36" />
      <line x1="90" y1="18" x2="90" y2="30" stroke="#3D3A4A" strokeWidth="1" />

      {/* Lines on the page */}
      <rect x="42" y="36" width="40" height="3" rx="1.5" fill="#3D3A4A" />
      <rect x="42" y="46" width="32" height="3" rx="1.5" fill="#3D3A4A" />
      <rect x="42" y="56" width="36" height="3" rx="1.5" fill="#3D3A4A" />
      <rect x="42" y="66" width="24" height="3" rx="1.5" fill="#3D3A4A" />
      <rect x="42" y="76" width="30" height="3" rx="1.5" fill="#3D3A4A" />
      <rect x="42" y="86" width="20" height="3" rx="1.5" fill="#3D3A4A" opacity="0.5" />

      {/* ── Magnifying glass ── */}
      {/* Glass circle outline */}
      <circle cx="100" cy="96" r="30" fill="#1C1A22" opacity="0.3" />
      <circle
        cx="100"
        cy="96"
        r="26"
        fill="#1C1A22"
        stroke="#2D2B36"
        strokeWidth="2"
      />
      {/* Glass inner face */}
      <circle cx="100" cy="96" r="22" fill="#1C1A22" opacity="0.8" />
      {/* Glass circle rim */}
      <circle
        cx="100"
        cy="96"
        r="22"
        stroke="#3D3A4A"
        strokeWidth="7"
        fill="none"
      />
      {/* Glass lens highlight */}
      <circle
        cx="100"
        cy="96"
        r="22"
        stroke="#8B5CF6"
        strokeWidth="3"
        fill="none"
        opacity="0.5"
      />

      {/* Handle */}
      <line
        x1="118"
        y1="114"
        x2="134"
        y2="130"
        stroke="#8B5CF6"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Handle highlight */}
      <line
        x1="118"
        y1="114"
        x2="134"
        y2="130"
        stroke="#C4B5FD"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.4"
      />

      {/* Empty page inside glass — three short faded lines */}
      <rect x="89" y="88" width="22" height="2.5" rx="1.25" fill="#3D3A4A" opacity="0.7" />
      <rect x="92" y="95" width="16" height="2.5" rx="1.25" fill="#3D3A4A" opacity="0.5" />
      <rect x="94" y="102" width="12" height="2.5" rx="1.25" fill="#3D3A4A" opacity="0.35" />

      {/* Lens reflection glint */}
      <ellipse cx="91" cy="87" rx="4" ry="2.5" fill="white" opacity="0.06" transform="rotate(-30 91 87)" />

      {/* Small floating dots */}
      <circle cx="62" cy="14" r="2" fill="#C4B5FD" opacity="0.4" />
      <circle cx="140" cy="70" r="1.5" fill="#8B5CF6" opacity="0.5" />
      <circle cx="26" cy="92" r="1.5" fill="#C4B5FD" opacity="0.3" />
    </svg>
  );
}
