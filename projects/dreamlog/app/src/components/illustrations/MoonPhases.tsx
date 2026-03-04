import { cn } from "@/lib/utils/cn";

interface MoonPhasesProps {
  /** Progress value from 0 (new moon) to 1 (full moon) */
  progress: number;
  className?: string;
}

/**
 * Displays 4 simplified moon phases (new, crescent, half, full) in a
 * horizontal row. The `progress` prop (0-1) determines how many phases
 * are highlighted, useful for showing "Day X of 14".
 */
export function MoonPhases({ progress, className }: MoonPhasesProps) {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const totalPhases = 4;
  const filledCount = Math.round(clampedProgress * totalPhases);

  const phaseRadius = 14;
  const gap = 20;
  const startX = 30;
  const cy = 24;

  return (
    <svg
      viewBox="0 0 200 48"
      fill="none"
      className={cn("h-12 w-48", className)}
      role="img"
      aria-label={`Progress: ${Math.round(clampedProgress * 100)} percent`}
    >
      {/* Connecting line behind the circles */}
      <line
        x1={startX}
        y1={cy}
        x2={startX + (totalPhases - 1) * (phaseRadius * 2 + gap)}
        y2={cy}
        stroke="#334155"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {filledCount > 0 && (
        <line
          x1={startX}
          y1={cy}
          x2={startX + (filledCount - 1) * (phaseRadius * 2 + gap)}
          y2={cy}
          stroke="url(#moonphase-line-grad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      )}

      {/* Phase 0: New Moon (empty circle) */}
      <g>
        <circle
          cx={startX}
          cy={cy}
          r={phaseRadius}
          fill={filledCount >= 1 ? "url(#moonphase-filled)" : "#1E293B"}
          stroke={filledCount >= 1 ? "#7C3AED" : "#334155"}
          strokeWidth="1.5"
        />
        {filledCount < 1 && (
          <circle cx={startX} cy={cy} r={phaseRadius - 3} fill="#334155" opacity="0.4" />
        )}
      </g>

      {/* Phase 1: Crescent Moon */}
      <g>
        <circle
          cx={startX + (phaseRadius * 2 + gap)}
          cy={cy}
          r={phaseRadius}
          fill={filledCount >= 2 ? "url(#moonphase-filled)" : "#1E293B"}
          stroke={filledCount >= 2 ? "#7C3AED" : "#334155"}
          strokeWidth="1.5"
        />
        {filledCount < 2 && (
          <path
            d={`M${startX + (phaseRadius * 2 + gap) + 4} ${cy - 10} A10 10 0 0 1 ${startX + (phaseRadius * 2 + gap) + 4} ${cy + 10} A6 6 0 0 0 ${startX + (phaseRadius * 2 + gap) + 4} ${cy - 10}`}
            fill="#334155"
            opacity="0.6"
          />
        )}
      </g>

      {/* Phase 2: Half Moon */}
      <g>
        <circle
          cx={startX + 2 * (phaseRadius * 2 + gap)}
          cy={cy}
          r={phaseRadius}
          fill={filledCount >= 3 ? "url(#moonphase-filled)" : "#1E293B"}
          stroke={filledCount >= 3 ? "#7C3AED" : "#334155"}
          strokeWidth="1.5"
        />
        {filledCount < 3 && (
          <path
            d={`M${startX + 2 * (phaseRadius * 2 + gap)} ${cy - phaseRadius} A${phaseRadius} ${phaseRadius} 0 0 1 ${startX + 2 * (phaseRadius * 2 + gap)} ${cy + phaseRadius} L${startX + 2 * (phaseRadius * 2 + gap)} ${cy - phaseRadius}Z`}
            fill="#334155"
            opacity="0.5"
          />
        )}
      </g>

      {/* Phase 3: Full Moon */}
      <g>
        <circle
          cx={startX + 3 * (phaseRadius * 2 + gap)}
          cy={cy}
          r={phaseRadius}
          fill={filledCount >= 4 ? "url(#moonphase-filled)" : "#1E293B"}
          stroke={filledCount >= 4 ? "#7C3AED" : "#334155"}
          strokeWidth="1.5"
        />
        {filledCount >= 4 && (
          <circle
            cx={startX + 3 * (phaseRadius * 2 + gap)}
            cy={cy}
            r={phaseRadius - 4}
            fill="url(#moonphase-inner-glow)"
            opacity="0.4"
          />
        )}
      </g>

      {/* Current phase pulsing indicator */}
      {filledCount > 0 && filledCount < totalPhases && (
        <circle
          cx={startX + filledCount * (phaseRadius * 2 + gap)}
          cy={cy}
          r={phaseRadius + 2}
          fill="none"
          stroke="#7C3AED"
          strokeWidth="1"
          opacity="0.4"
        >
          <animate
            attributeName="r"
            values={`${phaseRadius + 2};${phaseRadius + 5};${phaseRadius + 2}`}
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.4;0.1;0.4"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      <defs>
        <linearGradient id="moonphase-filled" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
        <linearGradient id="moonphase-line-grad" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#14B8A6" />
        </linearGradient>
        <radialGradient id="moonphase-inner-glow" cx="0.5" cy="0.5" r="0.5">
          <stop stopColor="#F1F5F9" stopOpacity="0.6" />
          <stop offset="1" stopColor="#A78BFA" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}
