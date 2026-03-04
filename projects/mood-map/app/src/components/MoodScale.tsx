import type { MoodLevel } from "@/types";
import { MOOD_CONFIG } from "@/types";

interface MoodScaleProps {
  value: MoodLevel | null;
  onChange: (level: MoodLevel) => void;
  size?: "sm" | "md" | "lg";
}

export function MoodScale({ value, onChange, size = "md" }: MoodScaleProps) {
  const sizeClasses = {
    sm: "w-10 h-10 text-xs",
    md: "w-14 h-14 text-sm",
    lg: "w-16 h-16 text-sm",
  };

  const levels = [1, 2, 3, 4, 5] as MoodLevel[];

  return (
    <div className="flex gap-2 justify-center">
      {levels.map((level) => {
        const config = MOOD_CONFIG[level];
        const isSelected = value === level;
        return (
          <button
            key={level}
            onClick={() => onChange(level)}
            className={`
              ${sizeClasses[size]}
              rounded-full flex flex-col items-center justify-center gap-0.5
              border-2 transition-all duration-150 font-medium
              focus:outline-none focus:ring-2 focus:ring-offset-2
              ${
                isSelected
                  ? "border-transparent scale-110 shadow-elevated"
                  : "border-border bg-surface hover:scale-105"
              }
            `}
            style={
              isSelected
                ? { backgroundColor: config.color, color: "white", boxShadow: `0 4px 12px ${config.color}55` }
                : { color: config.color }
            }
            aria-label={config.label}
            aria-pressed={isSelected}
          >
            <MoodIcon level={level} selected={isSelected} />
          </button>
        );
      })}
    </div>
  );
}

interface MoodIconProps {
  level: MoodLevel;
  selected: boolean;
}

function MoodIcon({ level, selected }: MoodIconProps) {
  const color = selected ? "white" : MOOD_CONFIG[level].color;
  const size = 20;

  // SVG face icons for each mood level
  const faces: Record<MoodLevel, JSX.Element> = {
    1: (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="7" cy="8" r="1.2" fill={color} />
        <circle cx="13" cy="8" r="1.2" fill={color} />
        <path d="M6.5 13.5C7.5 12 12.5 12 13.5 13.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <path d="M7 6.5L5.5 5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M13 6.5L14.5 5" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    2: (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="7" cy="8.5" r="1.2" fill={color} />
        <circle cx="13" cy="8.5" r="1.2" fill={color} />
        <path d="M7 13C8 12.2 12 12.2 13 13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    3: (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="7" cy="8.5" r="1.2" fill={color} />
        <circle cx="13" cy="8.5" r="1.2" fill={color} />
        <path d="M7 13H13" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    4: (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="7" cy="8" r="1.2" fill={color} />
        <circle cx="13" cy="8" r="1.2" fill={color} />
        <path d="M6.5 12C7.5 13.5 12.5 13.5 13.5 12" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    5: (
      <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <circle cx="7" cy="7.5" r="1.2" fill={color} />
        <circle cx="13" cy="7.5" r="1.2" fill={color} />
        <path d="M6 11.5C7 14 13 14 14 11.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="7" cy="7.5" r="2" stroke={color} strokeWidth="0.5" opacity="0.4" />
        <circle cx="13" cy="7.5" r="2" stroke={color} strokeWidth="0.5" opacity="0.4" />
      </svg>
    ),
  };

  return faces[level];
}
