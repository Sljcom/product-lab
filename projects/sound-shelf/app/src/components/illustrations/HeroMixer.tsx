interface HeroMixerProps {
  className?: string;
}

function HeroMixer({ className }: HeroMixerProps) {
  return (
    <svg
      viewBox="0 0 480 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Glow background */}
      <ellipse cx="240" cy="200" rx="160" ry="100" fill="#F59E0B" fillOpacity="0.06" />
      <ellipse cx="240" cy="200" rx="100" ry="60" fill="#F59E0B" fillOpacity="0.08" />

      {/* Mixer panel body */}
      <rect x="80" y="80" width="320" height="200" rx="16" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
      <rect x="96" y="96" width="288" height="168" rx="10" fill="#1E293B" />

      {/* Top display area */}
      <rect x="104" y="104" width="272" height="40" rx="8" fill="#0A0F1E" stroke="#334155" strokeWidth="1" />
      <text x="120" y="129" fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#F59E0B">
        SOUNDSHELF
      </text>
      {/* Waveform in display */}
      <g opacity="0.6">
        <rect x="260" y="115" width="3" height="18" rx="1.5" fill="#F59E0B" />
        <rect x="266" y="110" width="3" height="28" rx="1.5" fill="#F59E0B" />
        <rect x="272" y="118" width="3" height="12" rx="1.5" fill="#F59E0B" />
        <rect x="278" y="113" width="3" height="22" rx="1.5" fill="#F59E0B" />
        <rect x="284" y="116" width="3" height="16" rx="1.5" fill="#F59E0B" />
        <rect x="290" y="109" width="3" height="30" rx="1.5" fill="#F59E0B" />
        <rect x="296" y="117" width="3" height="14" rx="1.5" fill="#F59E0B" />
        <rect x="302" y="112" width="3" height="24" rx="1.5" fill="#F59E0B" />
        <rect x="308" y="115" width="3" height="18" rx="1.5" fill="#F59E0B" />
        <rect x="314" y="111" width="3" height="26" rx="1.5" fill="#F59E0B" />
        <rect x="320" y="118" width="3" height="12" rx="1.5" fill="#F59E0B" />
        <rect x="326" y="114" width="3" height="20" rx="1.5" fill="#F59E0B" />
        <rect x="332" y="117" width="3" height="14" rx="1.5" fill="#F59E0B" />
        <rect x="338" y="110" width="3" height="28" rx="1.5" fill="#F59E0B" />
        <rect x="344" y="116" width="3" height="16" rx="1.5" fill="#F59E0B" />
        <rect x="350" y="113" width="3" height="22" rx="1.5" fill="#F59E0B" />
        <rect x="356" y="118" width="3" height="12" rx="1.5" fill="#F59E0B" />
        <rect x="362" y="115" width="3" height="18" rx="1.5" fill="#F59E0B" />
      </g>

      {/* Channel sliders — 6 vertical faders */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 112 + i * 48;
        const heights = [70, 90, 55, 80, 65, 45];
        const h = heights[i] ?? 65;
        const colors = ["#60A5FA", "#FB923C", "#4ADE80", "#A78BFA", "#F59E0B", "#94A3B8"];
        const c = colors[i] ?? "#F59E0B";
        return (
          <g key={i}>
            {/* Fader track */}
            <rect x={x + 10} y="158" width="4" height="80" rx="2" fill="#0A0F1E" />
            {/* Fader fill */}
            <rect x={x + 10} y={158 + 80 - h} width="4" height={h} rx="2" fill={c} fillOpacity="0.5" />
            {/* Fader handle */}
            <rect x={x + 4} y={158 + 80 - h - 6} width="16" height="10" rx="3" fill={c} />
            {/* Channel dot indicator */}
            <circle cx={x + 12} cy="252" r="4" fill={c} />
          </g>
        );
      })}

      {/* Bottom knobs row */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 116 + i * 48;
        const colors = ["#60A5FA", "#FB923C", "#4ADE80", "#A78BFA", "#F59E0B", "#94A3B8"];
        const c = colors[i] ?? "#F59E0B";
        return (
          <g key={i}>
            <circle cx={x} cy="264" r="8" fill="#0A0F1E" stroke={c} strokeWidth="1.5" strokeOpacity="0.6" />
            <line
              x1={x}
              y1="258"
              x2={x}
              y2="262"
              stroke={c}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeOpacity="0.9"
            />
          </g>
        );
      })}

      {/* Power/play button — bottom right */}
      <circle cx="360" cy="255" r="12" fill="#F59E0B" fillOpacity="0.15" stroke="#F59E0B" strokeWidth="1.5" />
      <polygon points="358,250 358,260 367,255" fill="#F59E0B" />

      {/* Ambient glow dots */}
      <circle cx="100" cy="100" r="3" fill="#F59E0B" fillOpacity="0.3" />
      <circle cx="380" cy="100" r="3" fill="#60A5FA" fillOpacity="0.3" />
      <circle cx="100" cy="260" r="3" fill="#4ADE80" fillOpacity="0.3" />
      <circle cx="380" cy="260" r="3" fill="#A78BFA" fillOpacity="0.3" />

      {/* Decorative sound waves */}
      <path
        d="M 30 180 Q 50 160 60 180 Q 70 200 80 180"
        stroke="#F59E0B"
        strokeWidth="1.5"
        strokeOpacity="0.25"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M 400 180 Q 420 160 430 180 Q 440 200 450 180"
        stroke="#60A5FA"
        strokeWidth="1.5"
        strokeOpacity="0.25"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default HeroMixer;
