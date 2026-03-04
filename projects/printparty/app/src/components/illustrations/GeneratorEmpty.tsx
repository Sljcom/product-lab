export function GeneratorEmpty() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center">
      <svg
        viewBox="0 0 200 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-40 h-40 mb-6"
        aria-hidden="true"
      >
        {/* Paper with dotted border */}
        <rect x="30" y="20" width="140" height="140" rx="12" fill="white" stroke="#E7E5E4" strokeWidth="2" strokeDasharray="8 4" />
        {/* Sparkle on paper */}
        <path d="M100 60 L104 75 L119 79 L104 83 L100 98 L96 83 L81 79 L96 75 Z" fill="#FCD34D" />
        <path d="M140 40 L142 47 L149 49 L142 51 L140 58 L138 51 L131 49 L138 47 Z" fill="#F9A8C9" />
        <path d="M62 120 L64 126 L70 128 L64 130 L62 136 L60 130 L54 128 L60 126 Z" fill="#93C5FD" />
        {/* Arrow pointing up/left toward input */}
        <path d="M65 50 Q45 35 30 25" stroke="#F4623A" strokeWidth="2" strokeLinecap="round" strokeDasharray="5 3" markerEnd="url(#arrow)" />
        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="#F4623A" />
          </marker>
        </defs>
      </svg>
      <p className="text-base font-sans text-stone-500">
        Your printable will appear here
      </p>
      <p className="text-sm font-sans text-stone-400 mt-1">
        Enter a theme above to get started
      </p>
    </div>
  );
}
