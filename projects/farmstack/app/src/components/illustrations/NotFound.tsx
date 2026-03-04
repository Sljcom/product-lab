export function NotFound() {
  return (
    <div className="flex flex-col items-center py-16 text-center">
      <svg
        viewBox="0 0 160 140"
        className="mb-6 w-40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Ground */}
        <ellipse cx="80" cy="125" rx="60" ry="10" fill="#d4a474" opacity="0.4" />
        {/* Scarecrow pole */}
        <rect x="77" y="60" width="6" height="65" rx="3" fill="#8b6347" />
        {/* Crossbar */}
        <rect x="50" y="78" width="60" height="5" rx="2.5" fill="#6d4c37" />
        {/* Scarecrow body/shirt */}
        <rect x="60" y="82" width="40" height="30" rx="4" fill="#f5a623" />
        {/* Shirt stripes */}
        <rect x="67" y="82" width="4" height="30" rx="2" fill="#e08e0b" opacity="0.5" />
        <rect x="81" y="82" width="4" height="30" rx="2" fill="#e08e0b" opacity="0.5" />
        <rect x="89" y="82" width="4" height="30" rx="2" fill="#e08e0b" opacity="0.5" />
        {/* Left arm sleeve */}
        <rect x="50" y="78" width="15" height="7" rx="3.5" fill="#f5a623" />
        {/* Right arm sleeve */}
        <rect x="95" y="78" width="15" height="7" rx="3.5" fill="#f5a623" />
        {/* Pants */}
        <rect x="62" y="108" width="15" height="18" rx="3" fill="#3d9b40" />
        <rect x="82" y="108" width="15" height="18" rx="3" fill="#3d9b40" />
        {/* Head */}
        <ellipse cx="80" cy="62" rx="18" ry="16" fill="#fdd835" />
        {/* Eyes X X — confused look */}
        <text x="70" y="63" fontSize="10" fill="#3e2723" fontFamily="sans-serif">×</text>
        <text x="83" y="63" fontSize="10" fill="#3e2723" fontFamily="sans-serif">×</text>
        {/* Mouth — wavy line */}
        <path d="M73 70 Q80 67 87 70" stroke="#3e2723" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Hat */}
        <rect x="64" y="46" width="32" height="6" rx="3" fill="#3e2723" />
        <rect x="70" y="30" width="20" height="18" rx="4" fill="#4e3728" />
        {/* Hat band */}
        <rect x="70" y="43" width="20" height="4" fill="#f5a623" />
        {/* Crow on arm */}
        <ellipse cx="112" cy="76" rx="8" ry="5" fill="#3e2723" />
        <ellipse cx="117" cy="73" rx="4" ry="3" fill="#3e2723" />
        {/* Crow beak */}
        <polygon points="120,73 124,74 120,75" fill="#f5a623" />
        {/* Crow eye */}
        <circle cx="119" cy="73" r="1" fill="white" />
        {/* "404" near scarecrow */}
        <text x="30" y="95" fontSize="22" fontWeight="bold" fill="#c4956a" fontFamily="Nunito, sans-serif" opacity="0.4">4</text>
        <text x="110" y="95" fontSize="22" fontWeight="bold" fill="#c4956a" fontFamily="Nunito, sans-serif" opacity="0.4">4</text>
      </svg>

      <h2 className="text-2xl font-extrabold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>
        Lost in the field!
      </h2>
      <p className="mt-2 text-sm text-soil-500">
        This page wandered off somewhere. Even our scarecrow is confused.
      </p>
    </div>
  );
}
