export function EmptyInventory() {
  return (
    <div className="flex flex-col items-center py-8 text-center">
      <svg
        viewBox="0 0 120 100"
        className="mb-4 w-28 opacity-60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Basket body */}
        <ellipse cx="60" cy="70" rx="38" ry="22" fill="#e8c4a0" />
        <ellipse cx="60" cy="60" rx="38" ry="22" fill="#c4956a" />
        {/* Basket weave lines */}
        <line x1="30" y1="60" x2="90" y2="60" stroke="#8b6347" strokeWidth="1.5" />
        <line x1="30" y1="66" x2="90" y2="66" stroke="#8b6347" strokeWidth="1.5" />
        <line x1="30" y1="54" x2="90" y2="54" stroke="#8b6347" strokeWidth="1.5" />
        <line x1="45" y1="42" x2="45" y2="72" stroke="#8b6347" strokeWidth="1.5" />
        <line x1="60" y1="38" x2="60" y2="74" stroke="#8b6347" strokeWidth="1.5" />
        <line x1="75" y1="42" x2="75" y2="72" stroke="#8b6347" strokeWidth="1.5" />
        {/* Basket handle */}
        <path d="M35 55 Q60 20 85 55" stroke="#8b6347" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* Stars/sparkles around empty basket */}
        <circle cx="20" cy="40" r="2" fill="#f5a623" opacity="0.6" />
        <circle cx="100" cy="35" r="1.5" fill="#f5a623" opacity="0.6" />
        <circle cx="110" cy="55" r="1" fill="#3d9b40" opacity="0.5" />
      </svg>
      <p className="text-sm font-semibold text-soil-600" style={{ fontFamily: "Nunito, sans-serif" }}>
        Your basket is empty
      </p>
      <p className="mt-1 text-xs text-soil-400">
        Plant seeds and harvest crops to fill it up!
      </p>
    </div>
  );
}
