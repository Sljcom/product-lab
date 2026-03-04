import { useEffect } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { FarmPlot } from "@/features/farm/FarmPlot";
import { useGameStore } from "@/lib/gameStore";
import type { ZoneId } from "@/types/game";

interface ZoneTabsProps {
  activeZone: ZoneId;
  onSelect: (zoneId: ZoneId) => void;
}

function ZoneTabs({ activeZone, onSelect }: ZoneTabsProps) {
  const zones = useGameStore((s) => s.zones);
  const totalHarvested = useGameStore((s) => s.totalHarvested);

  return (
    <div className="flex gap-1.5 mb-3 flex-wrap">
      {zones.map((zone) => {
        const remaining = zone.unlockMilestone - totalHarvested;
        return (
          <button
            key={zone.id}
            onClick={() => zone.unlocked && onSelect(zone.id)}
            disabled={!zone.unlocked}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition-all ${
              zone.unlocked
                ? activeZone === zone.id
                  ? "bg-meadow-500 text-white shadow-sm"
                  : "bg-cream border border-soil-200 text-soil-600 hover:bg-meadow-50"
                : "bg-soil-100 text-soil-400 cursor-not-allowed border border-soil-100"
            }`}
            style={{ fontFamily: "Nunito, sans-serif" }}
          >
            {!zone.unlocked && <Lock className="size-3" />}
            {zone.name}
            {!zone.unlocked && remaining > 0 && (
              <span className="text-xs opacity-70">({remaining} more harvests)</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

interface FarmGridProps {
  activeZone: ZoneId;
  onZoneChange: (zoneId: ZoneId) => void;
  onHarvest: (zoneId: ZoneId, plotId: string) => void;
}

export function FarmGrid({ activeZone, onZoneChange, onHarvest }: FarmGridProps) {
  const zones = useGameStore((s) => s.zones);
  const tickPlots = useGameStore((s) => s.tickPlots);

  // Poll for crop readiness every 5 seconds
  useEffect(() => {
    const interval = setInterval(tickPlots, 5000);
    return () => clearInterval(interval);
  }, [tickPlots]);

  const currentZone = zones.find((z) => z.id === activeZone);

  if (!currentZone) return null;

  return (
    <div>
      <ZoneTabs activeZone={activeZone} onSelect={onZoneChange} />

      <motion.div
        key={activeZone}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="grid grid-cols-4 gap-2 sm:gap-3"
      >
        {currentZone.plots.map((plot) => (
          <FarmPlot
            key={plot.id}
            plot={plot}
            zoneId={activeZone}
            onHarvest={onHarvest}
          />
        ))}
      </motion.div>
    </div>
  );
}
