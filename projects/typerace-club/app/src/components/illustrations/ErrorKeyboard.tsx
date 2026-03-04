export function ErrorKeyboard() {
  return (
    <svg viewBox="0 0 200 160" className="w-48" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Keyboard */}
      <rect x="20" y="80" width="160" height="60" rx="8" fill="var(--color-slate)" stroke="var(--color-mist)" strokeWidth="1.5"/>
      {/* Keys - broken */}
      <rect x="30" y="92" width="14" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="48" y="92" width="14" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="66" y="92" width="14" height="10" rx="2" fill="var(--color-mist)"/>
      <rect x="84" y="92" width="14" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="102" y="92" width="14" height="10" rx="2" fill="var(--color-ember)" opacity="0.7"/>
      <rect x="120" y="92" width="14" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="138" y="92" width="14" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="30" y="108" width="40" height="10" rx="2" fill="var(--color-mist)" opacity="0.5"/>
      <rect x="74" y="108" width="80" height="10" rx="2" fill="var(--color-mist)"/>
      {/* Flying broken key */}
      <rect x="100" y="20" width="22" height="18" rx="3" fill="var(--color-ember)" opacity="0.8" transform="rotate(15 100 20)"/>
      <text x="108" y="33" fontFamily="monospace" fontSize="9" fill="white" transform="rotate(15 108 33)">!</text>
      {/* Cracks */}
      <path d="M96 72 L104 60 M104 60 L98 50" stroke="var(--color-ember)" strokeWidth="1.5" opacity="0.6"/>
    </svg>
  )
}
