import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FarmGrid } from "@/features/farm/FarmGrid";
import { InventoryPanel } from "@/features/inventory/InventoryPanel";
import { CraftingTable } from "@/features/crafting/CraftingTable";
import { QuestsPanel } from "@/features/quests/QuestsPanel";
import { MarketPanel } from "@/features/market/MarketPanel";
import { ToastContainer, useToast } from "@/components/ui/Toast";
import { useGameStore } from "@/lib/gameStore";
import { CROPS } from "@/lib/crops";
import type { ZoneId, CropType, GoodType } from "@/types/game";
import { LayoutGrid, ShoppingBag, Hammer, Scroll, ShoppingCart } from "lucide-react";

type TabId = "farm" | "inventory" | "crafting" | "quests" | "market";

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: "farm", label: "Farm", icon: <LayoutGrid className="size-4" /> },
  { id: "inventory", label: "Barn", icon: <ShoppingBag className="size-4" /> },
  { id: "crafting", label: "Craft", icon: <Hammer className="size-4" /> },
  { id: "quests", label: "Quests", icon: <Scroll className="size-4" /> },
  { id: "market", label: "Market", icon: <ShoppingCart className="size-4" /> },
];

export function GamePage() {
  const [activeZone, setActiveZone] = useState<ZoneId>("starter");
  const [activeTab, setActiveTab] = useState<TabId>("farm");
  const { craftGood, buySeed, farmName } = useGameStore();
  const { toasts, addToast } = useToast();

  const handleHarvest = (_zoneId: ZoneId, _plotId: string) => {
    addToast("Harvest collected!", "success");
  };

  const handleCraft = (goodId: GoodType) => {
    const success = craftGood(goodId);
    if (success) {
      addToast("Crafted successfully!", "success");
    } else {
      addToast("Not enough ingredients", "error");
    }
  };

  const handleBuySeed = (crop: CropType) => {
    const success = buySeed(crop, 3);
    if (success) {
      addToast(`Bought 3 ${CROPS[crop].name} seeds`, "success");
    } else {
      addToast("Not enough coins!", "error");
    }
  };

  return (
    <div className="min-h-screen">
      {/* Farm name */}
      <div className="mx-auto max-w-5xl px-4 pt-4 pb-2">
        <h1
          className="text-xl font-extrabold text-meadow-700"
          style={{ fontFamily: "Nunito, sans-serif" }}
        >
          {farmName}
        </h1>
      </div>

      {/* Desktop: two-column layout */}
      <div className="mx-auto max-w-5xl px-4 pb-8 hidden sm:grid sm:grid-cols-3 sm:gap-6">
        {/* Left: Farm grid (2/3 width) */}
        <div className="sm:col-span-2 rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
          <FarmGrid
            activeZone={activeZone}
            onZoneChange={setActiveZone}
            onHarvest={handleHarvest}
          />
        </div>

        {/* Right: Panels (1/3) */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
            <QuestsPanel />
          </div>
          <div className="rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
            <InventoryPanel />
          </div>
          <div className="rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
            <CraftingTable onCraft={handleCraft} />
          </div>
          <div className="rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
            <MarketPanel onBuySeed={handleBuySeed} />
          </div>
        </div>
      </div>

      {/* Mobile: Tabs */}
      <div className="sm:hidden">
        {/* Tab content */}
        <div className="mx-4 mb-24 rounded-2xl bg-cream border border-soil-100 p-4 shadow-sm">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {activeTab === "farm" && (
                <FarmGrid activeZone={activeZone} onZoneChange={setActiveZone} onHarvest={handleHarvest} />
              )}
              {activeTab === "inventory" && <InventoryPanel />}
              {activeTab === "crafting" && <CraftingTable onCraft={handleCraft} />}
              {activeTab === "quests" && <QuestsPanel />}
              {activeTab === "market" && <MarketPanel onBuySeed={handleBuySeed} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom tab bar */}
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-cream border-t border-soil-200 px-2 pb-safe">
          <div className="flex justify-around py-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? "text-meadow-600 bg-meadow-50"
                    : "text-soil-400"
                }`}
                style={{ fontFamily: "Nunito, sans-serif" }}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </nav>
      </div>

      <ToastContainer toasts={toasts} />
    </div>
  );
}
