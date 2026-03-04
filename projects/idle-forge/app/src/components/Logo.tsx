interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "h-10", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-full" fill="none">
        {/* Anvil body */}
        <path
          d="M8 22 L32 22 L35 27 L30 30 L10 30 L5 27 Z"
          fill="#3D3D56"
          stroke="#4D4D6A"
          strokeWidth="0.5"
        />
        {/* Anvil top */}
        <path
          d="M10 22 L30 22 L28 18 L12 18 Z"
          fill="#4D4D6A"
        />
        {/* Anvil horn */}
        <path
          d="M28 20 L36 19 L36 21 L30 22 Z"
          fill="#3D3D56"
        />
        {/* Anvil base */}
        <rect x="14" y="30" width="12" height="4" rx="1" fill="#2D2D42" />
        {/* Ember spark */}
        <circle cx="20" cy="12" r="3" fill="#E8742A">
          <animate attributeName="opacity" values="1;0.5;1" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="20" cy="12" r="5" fill="none" stroke="#F5B041" strokeWidth="0.5" opacity="0.5">
          <animate attributeName="r" values="5;8;5" dur="1.5s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0;0.5" dur="1.5s" repeatCount="indefinite" />
        </circle>
        {/* Small sparks */}
        <circle cx="16" cy="9" r="1" fill="#F5B041" opacity="0.7">
          <animate attributeName="cy" values="9;5;9" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0;0.7" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="24" cy="10" r="0.8" fill="#E8742A" opacity="0.6">
          <animate attributeName="cy" values="10;6;10" dur="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0;0.6" dur="1.8s" repeatCount="indefinite" />
        </circle>
      </svg>
      {showText && (
        <span className="font-heading text-xl font-bold tracking-wide text-parchment">
          Idle<span className="text-ember">Forge</span>
        </span>
      )}
    </div>
  );
}
