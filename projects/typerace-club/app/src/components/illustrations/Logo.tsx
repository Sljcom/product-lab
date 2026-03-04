interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

const sizeMap = {
  sm: { chevron: 16, text: 18 },
  md: { chevron: 20, text: 22 },
  lg: { chevron: 28, text: 28 },
};

export function Logo({ size = 'md', showWordmark = true }: LogoProps) {
  const { chevron, text } = sizeMap[size];
  return (
    <svg
      viewBox="0 0 180 32"
      width={180 * (text / 22)}
      height={32 * (text / 22)}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="TypeRace.club"
    >
      {/* Racing chevron ">" */}
      <path
        d={`M4 4 L${chevron - 4} 16 L4 28`}
        stroke="#F5C842"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={`M12 4 L${chevron + 4} 16 L12 28`}
        stroke="#F5C842"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.5"
      />
      {showWordmark && (
        <>
          {/* TypeRace */}
          <text
            x={chevron + 16}
            y="22"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontSize={text}
            fontWeight="700"
            fill="#E8EAF0"
            letterSpacing="-0.5"
          >
            TypeRace
          </text>
          {/* .club */}
          <text
            x={chevron + 16 + (text * 4.2)}
            y="22"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontSize={text}
            fontWeight="600"
            fill="#F5C842"
            letterSpacing="-0.3"
          >
            .club
          </text>
        </>
      )}
    </svg>
  );
}
