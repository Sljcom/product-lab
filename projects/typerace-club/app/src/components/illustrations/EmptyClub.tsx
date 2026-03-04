export function EmptyClub() {
  return (
    <svg viewBox="0 0 200 160" className="w-48 text-[var(--color-mist)]" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Keyboard base */}
      <rect x="30" y="100" width="140" height="50" rx="8" fill="var(--color-slate)" stroke="var(--color-mist)" strokeWidth="1.5"/>
      {/* Keys */}
      <rect x="40" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="58" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="76" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="94" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="112" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="130" y="110" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="40" y="126" width="44" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="88" y="126" width="68" height="10" rx="2" fill="var(--color-mist)"/>
      {/* Empty podium */}
      <rect x="80" y="60" width="40" height="40" rx="4" fill="var(--color-slate)" stroke="var(--color-mist)" strokeWidth="1.5" strokeDasharray="4 2"/>
      {/* Trophy outline */}
      <path d="M94 72 Q94 86 100 86 Q106 86 106 72" stroke="var(--color-mist)" strokeWidth="1.5" fill="none"/>
      <line x1="100" y1="86" x2="100" y2="93" stroke="var(--color-mist)" strokeWidth="1.5"/>
      <line x1="95" y1="93" x2="105" y2="93" stroke="var(--color-mist)" strokeWidth="1.5"/>
      {/* Stars */}
      <circle cx="50" cy="50" r="2" fill="var(--color-race-gold)" opacity="0.4"/>
      <circle cx="150" cy="40" r="1.5" fill="var(--color-race-gold)" opacity="0.4"/>
      <circle cx="165" cy="70" r="2" fill="var(--color-race-gold)" opacity="0.3"/>
      <circle cx="35" cy="75" r="1.5" fill="var(--color-race-gold)" opacity="0.3"/>
    </svg>
  )
}
