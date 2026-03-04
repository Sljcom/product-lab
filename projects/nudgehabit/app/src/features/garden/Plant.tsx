import { motion } from "framer-motion";
import type { GrowthStage } from "@/types/garden";
import { GROWTH_VISUALS, STAGE_COLORS } from "./plants";

interface PlantProps {
  habitName: string;
  habitEmoji: string;
  stage: GrowthStage;
  score: number;
  x: number;
  y: number;
  onTap?: () => void;
}

function Plant({ habitName, habitEmoji, stage, score, x, y, onTap }: PlantProps) {
  const visual = GROWTH_VISUALS[stage];
  const color = STAGE_COLORS[stage];

  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      style={{ cursor: onTap ? "pointer" : "default" }}
      onClick={onTap}
    >
      {/* Ground circle */}
      <ellipse
        cx={x}
        cy={y + 30}
        rx={30}
        ry={8}
        fill={color}
        opacity={0.2}
      />

      {/* Plant emoji */}
      <text
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={36 * visual.scale}
        className="select-none"
      >
        {visual.emoji}
      </text>

      {/* Habit emoji badge */}
      <text
        x={x + 20}
        y={y - 20}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        className="select-none"
      >
        {habitEmoji}
      </text>

      {/* Label */}
      <text
        x={x}
        y={y + 48}
        textAnchor="middle"
        className="fill-gray-700 dark:fill-gray-300 text-[11px] font-medium"
      >
        {habitName.length > 12 ? habitName.slice(0, 12) + "..." : habitName}
      </text>

      {/* Score */}
      <text
        x={x}
        y={y + 62}
        textAnchor="middle"
        className="fill-gray-400 dark:fill-gray-500 text-[10px]"
      >
        {score}%
      </text>
    </motion.g>
  );
}

export default Plant;
