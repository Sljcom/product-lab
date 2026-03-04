import { useMemo, useState } from "react";
import Plant from "./Plant";
import { getPlantPosition } from "./plants";
import { useHabitStore } from "@/stores/habitStore";
import { calculateHabitConsistency, scoreToGrowthStage } from "@/lib/consistency";
import type { GardenPlant } from "@/types/garden";
import ConsistencyScore from "@/components/ConsistencyScore";

interface GardenSceneProps {
  compact?: boolean;
}

function GardenScene({ compact = false }: GardenSceneProps) {
  const { habits, entries, graceDays } = useHabitStore();
  const [selectedPlant, setSelectedPlant] = useState<string | null>(null);

  const activeHabits = useMemo(
    () => habits.filter((h) => !h.archivedAt),
    [habits],
  );

  const gardenPlants: GardenPlant[] = useMemo(() => {
    return activeHabits.map((habit, index) => {
      const score = calculateHabitConsistency(habit, entries, graceDays);
      const pos = getPlantPosition(index, activeHabits.length);
      return {
        habitId: habit.id,
        habitName: habit.name,
        habitEmoji: habit.emoji,
        consistencyScore: score,
        stage: scoreToGrowthStage(score),
        position: pos,
      };
    });
  }, [activeHabits, entries, graceDays]);

  const rows = Math.ceil(activeHabits.length / 3);
  const svgHeight = compact ? 180 : Math.max(200, rows * 110 + 80);
  const svgWidth = 350;

  const selected = gardenPlants.find((p) => p.habitId === selectedPlant);

  return (
    <div className="space-y-3">
      <div className="relative rounded-2xl bg-gradient-to-b from-sky-100 to-green-50 dark:from-sky-900/20 dark:to-green-900/20 overflow-hidden border border-green-200 dark:border-green-800">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full"
          style={{ maxHeight: compact ? 180 : 400 }}
        >
          {gardenPlants.map((plant) => (
            <Plant
              key={plant.habitId}
              habitName={plant.habitName}
              habitEmoji={plant.habitEmoji}
              stage={plant.stage}
              score={plant.consistencyScore}
              x={plant.position.x}
              y={plant.position.y}
              onTap={compact ? undefined : () => setSelectedPlant(plant.habitId)}
            />
          ))}

          {activeHabits.length === 0 && (
            <text
              x={svgWidth / 2}
              y={svgHeight / 2}
              textAnchor="middle"
              className="fill-gray-400 dark:fill-gray-500 text-sm"
            >
              Add habits to grow your garden
            </text>
          )}
        </svg>
      </div>

      {!compact && selected && (
        <div className="flex items-center gap-4 rounded-xl bg-white dark:bg-gray-800 p-4 border border-gray-200 dark:border-gray-700">
          <span className="text-3xl">{selected.habitEmoji}</span>
          <div className="flex-1">
            <p className="font-medium text-gray-900 dark:text-white">{selected.habitName}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {selected.stage.charAt(0).toUpperCase() + selected.stage.slice(1)} stage
            </p>
          </div>
          <ConsistencyScore score={selected.consistencyScore} size="sm" />
        </div>
      )}
    </div>
  );
}

export default GardenScene;
