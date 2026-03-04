interface EmptyRecipeIllustrationProps {
  className?: string;
}

export function EmptyRecipeIllustration({ className = 'w-48 h-48' }: EmptyRecipeIllustrationProps) {
  return (
    <svg viewBox="0 0 200 200" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Open cookbook */}
      <rect x="30" y="60" width="65" height="90" rx="4" fill="#F5F4EF" stroke="#E8E6DF" strokeWidth="1.5" />
      <rect x="105" y="60" width="65" height="90" rx="4" fill="#FFFFFF" stroke="#E8E6DF" strokeWidth="1.5" />
      {/* Spine */}
      <line x1="95" y1="58" x2="95" y2="152" stroke="#E8E6DF" strokeWidth="2" />
      <line x1="105" y1="58" x2="105" y2="152" stroke="#E8E6DF" strokeWidth="2" />
      {/* Dotted lines on left page */}
      <line x1="42" y1="78" x2="82" y2="78" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="42" y1="90" x2="82" y2="90" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="42" y1="102" x2="72" y2="102" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="42" y1="114" x2="78" y2="114" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="42" y1="126" x2="68" y2="126" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      {/* Dotted lines on right page */}
      <line x1="118" y1="78" x2="158" y2="78" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="118" y1="90" x2="158" y2="90" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      <line x1="118" y1="102" x2="148" y2="102" stroke="#A8A29E" strokeWidth="1" strokeDasharray="3 3" />
      {/* Small whisk decoration */}
      <g transform="translate(138, 115) rotate(-25)">
        <line x1="0" y1="0" x2="0" y2="28" stroke="#C2410C" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="0" cy="-2" rx="5" ry="8" stroke="#C2410C" strokeWidth="1.5" fill="none" />
        <ellipse cx="0" cy="-2" rx="3" ry="6" stroke="#FDBA74" strokeWidth="1" fill="none" />
      </g>
      {/* Small steam/aroma curves above */}
      <path d="M85 50 Q88 44, 85 38" stroke="#FDBA74" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
      <path d="M92 48 Q95 40, 92 33" stroke="#FDBA74" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
      <path d="M110 50 Q113 44, 110 38" stroke="#FDBA74" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.6" />
      {/* Small bookmark tab */}
      <path d="M155 60 L155 45 L165 52.5 L155 60Z" fill="#C2410C" opacity="0.8" />
    </svg>
  );
}
