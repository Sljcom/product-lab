export function Logo({ className = "", size = 32 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Ledger book spine */}
      <rect x="4" y="3" width="20" height="26" rx="3" fill="#1E5C41"/>
      <rect x="7" y="3" width="17" height="26" rx="2" fill="#F5F5F5"/>
      {/* Lines on pages */}
      <rect x="11" y="9" width="9" height="1.5" rx="0.75" fill="#A8D5BC"/>
      <rect x="11" y="13" width="9" height="1.5" rx="0.75" fill="#A8D5BC"/>
      <rect x="11" y="17" width="6" height="1.5" rx="0.75" fill="#A8D5BC"/>
      {/* Trend arrow */}
      <path d="M11 23 L15 19 L18 21 L22 16" stroke="#3D9A73" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="22" cy="16" r="2" fill="#3D9A73"/>
    </svg>
  );
}

export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Logo size={28} />
      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 18, color: "#1A1A1A" }}>
        Gig<span style={{ color: "#3D9A73" }}>Ledger</span>
      </span>
    </div>
  );
}
