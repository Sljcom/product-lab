import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import type { TrackColor } from "@/types/beat";

interface GridCellProps {
  active: boolean;
  color: TrackColor;
  isCurrentStep: boolean;
  trackIndex: number;
  step: number;
  onToggle: (trackIndex: number, step: number) => void;
  disabled?: boolean;
}

const COLOR_CLASSES: Record<TrackColor, { active: string; hover: string; glow: string }> = {
  violet: {
    active: "bg-violet",
    hover: "hover:bg-violet/30",
    glow: "shadow-[0_0_12px_rgba(139,92,246,0.4)]",
  },
  pink: {
    active: "bg-pink",
    hover: "hover:bg-pink/30",
    glow: "shadow-[0_0_12px_rgba(236,72,153,0.4)]",
  },
  cyan: {
    active: "bg-cyan",
    hover: "hover:bg-cyan/30",
    glow: "shadow-[0_0_12px_rgba(6,182,212,0.4)]",
  },
  lime: {
    active: "bg-lime",
    hover: "hover:bg-lime/30",
    glow: "shadow-[0_0_12px_rgba(132,204,22,0.4)]",
  },
};

const GridCell = memo(function GridCell({
  active,
  color,
  isCurrentStep,
  trackIndex,
  step,
  onToggle,
  disabled = false,
}: GridCellProps) {
  const handleClick = useCallback(() => {
    if (!disabled) {
      onToggle(trackIndex, step);
    }
  }, [trackIndex, step, onToggle, disabled]);

  const colors = COLOR_CLASSES[color];

  return (
    <motion.button
      onClick={handleClick}
      whileTap={disabled ? undefined : { scale: 0.9 }}
      className={clsx(
        "w-7 h-7 sm:w-9 sm:h-9 lg:w-12 lg:h-12",
        "rounded-[var(--radius-sm)] border transition-colors duration-100 cursor-pointer",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet",
        active
          ? `${colors.active} ${colors.glow} border-transparent`
          : `bg-bg-elevated border-border ${colors.hover}`,
        isCurrentStep && !active && "bg-white/[0.06]",
        disabled && "opacity-40 cursor-not-allowed",
      )}
      aria-label={`Track ${trackIndex + 1}, step ${step + 1}${active ? ", active" : ""}`}
    />
  );
});

export default GridCell;
