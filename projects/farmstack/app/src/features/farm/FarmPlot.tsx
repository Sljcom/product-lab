import { useState } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";
import { Sprout } from "lucide-react";
import { CropIcon } from "@/components/illustrations/crops/CropIcon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { SeedSelector } from "@/features/farm/SeedSelector";
import { getGrowthProgress } from "@/lib/crops";
import { useGameStore } from "@/lib/gameStore";
import type { PlotState, ZoneId } from "@/types/game";

interface FarmPlotProps {
  plot: PlotState;
  zoneId: ZoneId;
  onHarvest: (zoneId: ZoneId, plotId: string) => void;
}

export function FarmPlot({ plot, zoneId, onHarvest }: FarmPlotProps) {
  const [showSelector, setShowSelector] = useState(false);
  const harvestPlot = useGameStore((s) => s.harvestPlot);

  const progress = getGrowthProgress(plot);

  const handleClick = () => {
    if (plot.status === "empty") {
      setShowSelector(true);
    } else if (plot.status === "ready") {
      onHarvest(zoneId, plot.id);
      harvestPlot(zoneId, plot.id);
    }
  };

  const bgColor = {
    empty: "bg-soil-200 hover:bg-soil-300",
    growing: "bg-meadow-50 border-meadow-200",
    ready: "bg-harvest-50 border-harvest-300 cursor-pointer",
  }[plot.status];

  return (
    <>
      <motion.button
        onClick={handleClick}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className={clsx(
          "relative flex flex-col items-center justify-center rounded-xl border-2 transition-all",
          "aspect-square w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-meadow-500",
          bgColor,
          plot.status === "empty" && "border-soil-300 cursor-pointer",
          plot.status === "growing" && "border-meadow-200 cursor-default",
          plot.status === "ready" && "border-harvest-300 shadow-sm"
        )}
        aria-label={
          plot.status === "empty"
            ? "Empty plot — click to plant"
            : plot.status === "ready"
            ? `${plot.crop} ready to harvest`
            : `${plot.crop} growing`
        }
      >
        {/* Soil texture pattern — empty */}
        {plot.status === "empty" && (
          <div className="flex flex-col items-center gap-0.5 opacity-50">
            {/* Simple furrow lines */}
            <div className="w-8 h-0.5 rounded bg-soil-400" />
            <div className="w-6 h-0.5 rounded bg-soil-400" />
            <div className="w-8 h-0.5 rounded bg-soil-400" />
          </div>
        )}

        {/* Growing state */}
        {plot.status === "growing" && plot.crop && (
          <div className="flex flex-col items-center gap-1 w-full px-2">
            <Sprout className="size-5 text-meadow-500 opacity-70" />
            <ProgressBar value={progress} color="green" />
          </div>
        )}

        {/* Ready state */}
        {plot.status === "ready" && plot.crop && (
          <>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            >
              <CropIcon crop={plot.crop} size={32} />
            </motion.div>
            {/* Ready badge */}
            <div className="absolute -top-1.5 -right-1.5 rounded-full bg-harvest-400 text-xs font-bold text-white px-1.5 py-0.5 shadow-sm"
              style={{ fontFamily: "Nunito, sans-serif", fontSize: "9px" }}
            >
              Ready!
            </div>
          </>
        )}
      </motion.button>

      <SeedSelector
        open={showSelector}
        onClose={() => setShowSelector(false)}
        zoneId={zoneId}
        plotId={plot.id}
      />
    </>
  );
}
