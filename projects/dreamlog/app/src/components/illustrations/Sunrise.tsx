import { cn } from "@/lib/utils/cn";

interface SunriseProps {
  className?: string;
}

export function Sunrise({ className }: SunriseProps) {
  const rayAngles = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330];

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={cn("h-48 w-48", className)}
      aria-hidden="true"
    >
      {/* Warm ambient glow behind everything */}
      <circle cx="100" cy="100" r="90" fill="url(#sunrise-ambient)" opacity="0.15" />

      {/* Rays emanating outward */}
      {rayAngles.map((angle, i) => {
        const radians = (angle * Math.PI) / 180;
        const innerR = 48;
        const outerR = 78;
        const x1 = 100 + Math.cos(radians) * innerR;
        const y1 = 100 + Math.sin(radians) * innerR;
        const x2 = 100 + Math.cos(radians) * outerR;
        const y2 = 100 + Math.sin(radians) * outerR;

        return (
          <line
            key={angle}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#sunrise-ray-grad)"
            strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
            strokeLinecap="round"
            opacity={i % 2 === 0 ? 0.6 : 0.35}
          >
            <animate
              attributeName="opacity"
              values={i % 2 === 0 ? "0.6;0.3;0.6" : "0.35;0.15;0.35"}
              dur={`${3 + (i % 3)}s`}
              repeatCount="indefinite"
            />
          </line>
        );
      })}

      {/* Outer glow ring */}
      <circle
        cx="100"
        cy="100"
        r="42"
        fill="url(#sunrise-outer-glow)"
        opacity="0.3"
      >
        <animate
          attributeName="r"
          values="42;46;42"
          dur="4s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="opacity"
          values="0.3;0.15;0.3"
          dur="4s"
          repeatCount="indefinite"
        />
      </circle>

      {/* Main sun circle with peach/amber gradient */}
      <circle cx="100" cy="100" r="34" fill="url(#sunrise-sun)" />

      {/* Inner highlight for warmth */}
      <circle cx="94" cy="94" r="18" fill="url(#sunrise-highlight)" opacity="0.5" />

      <defs>
        <radialGradient id="sunrise-ambient" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#FBBF24" stopOpacity="0.4" />
          <stop offset="0.5" stopColor="#FB923C" stopOpacity="0.2" />
          <stop offset="1" stopColor="#FB923C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunrise-sun" cx="0.4" cy="0.35" r="0.65">
          <stop stopColor="#FBBF24" />
          <stop offset="0.6" stopColor="#FB923C" />
          <stop offset="1" stopColor="#F97316" />
        </radialGradient>
        <radialGradient id="sunrise-highlight" cx="0.4" cy="0.3" r="0.6">
          <stop stopColor="#FEF3C7" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FBBF24" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sunrise-outer-glow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#FBBF24" stopOpacity="0.4" />
          <stop offset="1" stopColor="#FB923C" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sunrise-ray-grad" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#FBBF24" />
          <stop offset="1" stopColor="#FB923C" stopOpacity="0.3" />
        </linearGradient>
      </defs>
    </svg>
  );
}
