import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { CropIcon } from "@/components/illustrations/crops/CropIcon";
import { CROPS, CROP_ORDER } from "@/lib/crops";
import { useGameStore } from "@/lib/gameStore";
import type { CropType, ZoneId } from "@/types/game";

interface SeedSelectorProps {
  open: boolean;
  onClose: () => void;
  zoneId: ZoneId;
  plotId: string;
}

export function SeedSelector({ open, onClose, zoneId, plotId }: SeedSelectorProps) {
  const { seedStock, plantCrop } = useGameStore();
  const [selected, setSelected] = useState<CropType | null>(null);

  const handlePlant = () => {
    if (!selected) return;
    const success = plantCrop(zoneId, plotId, selected);
    if (success) {
      setSelected(null);
      onClose();
    }
  };

  return (
    <Modal open={open} onClose={onClose} title="Choose a Seed" maxWidth="sm">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {CROP_ORDER.map((crop) => {
          const def = CROPS[crop];
          const stock = seedStock[crop] ?? 0;
          const isSelected = selected === crop;
          const outOfStock = stock <= 0;
          return (
            <button
              key={crop}
              onClick={() => !outOfStock && setSelected(crop)}
              disabled={outOfStock}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2.5 transition-all ${
                isSelected
                  ? "border-meadow-500 bg-meadow-50"
                  : outOfStock
                  ? "border-soil-100 bg-soil-50 opacity-40 cursor-not-allowed"
                  : "border-soil-100 bg-cream hover:border-meadow-300 hover:bg-meadow-50"
              }`}
            >
              <CropIcon crop={crop} size={36} />
              <span className="text-xs font-bold text-soil-700" style={{ fontFamily: "Nunito, sans-serif" }}>
                {def.name}
              </span>
              <span className="text-xs text-soil-400 font-mono">{stock} left</span>
            </button>
          );
        })}
      </div>

      {selected && (
        <div className="mb-3 rounded-lg bg-harvest-50 border border-harvest-200 px-3 py-2 text-xs text-harvest-700">
          Grows in {Math.round(CROPS[selected].growthMs / 60000)} min
          &nbsp;&bull;&nbsp; Sells for {CROPS[selected].harvestValue} coins
          &nbsp;&bull;&nbsp; +{CROPS[selected].xpGain} XP
        </div>
      )}

      <div className="flex gap-2">
        <Button variant="secondary" onClick={onClose} className="flex-1">Cancel</Button>
        <Button
          variant="harvest"
          onClick={handlePlant}
          disabled={!selected}
          className="flex-1"
        >
          Plant Seed
        </Button>
      </div>
    </Modal>
  );
}
