import { Flame, Hammer } from "lucide-react";
import clsx from "clsx";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { CraftingJob } from "@/engine/types";

interface CraftingQueueProps {
  queue: CraftingJob[];
}

const STATION_ICONS: Record<string, React.ReactNode> = {
  furnace: <Flame className="size-3 text-forge-red" />,
  workbench_component: <Hammer className="size-3 text-ember" />,
  workbench_equipment: <Hammer className="size-3 text-molten" />,
};

const STATION_COLORS: Record<string, "forge-red" | "ember" | "molten"> = {
  furnace: "forge-red",
  workbench_component: "ember",
  workbench_equipment: "molten",
};

export function CraftingQueue({ queue }: CraftingQueueProps) {
  if (queue.length === 0) return null;

  return (
    <div className="pointer-events-auto absolute left-1/2 top-16 -translate-x-1/2">
      <div className="flex gap-2 rounded-xl border border-ash/30 bg-shadow/85 px-3 py-2 backdrop-blur-md">
        {queue.slice(0, 5).map((job) => (
          <div
            key={job.id}
            className={clsx(
              "flex min-w-[100px] items-center gap-2 rounded-lg border border-ash/20 bg-steel/40 px-2 py-1"
            )}
          >
            {STATION_ICONS[job.station]}
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="text-[10px] font-medium text-smoke truncate">
                {job.recipe.name}
              </span>
              <ProgressBar
                value={job.progress}
                color={STATION_COLORS[job.station] ?? "ember"}
                size="sm"
              />
            </div>
          </div>
        ))}
        {queue.length > 5 && (
          <span className="self-center text-[10px] text-iron">
            +{queue.length - 5} more
          </span>
        )}
      </div>
    </div>
  );
}
