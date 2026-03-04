import { useState } from "react";
import { Flame, Hammer, Swords } from "lucide-react";
import clsx from "clsx";
import { Button } from "@/components/ui/Button";
import { formatDuration } from "@/lib/format";
import type { SmeltingRecipe, ComponentRecipe, EquipmentRecipe, GameState } from "@/engine/types";
import type { GameEngine } from "@/engine/GameEngine";
import { SMELTING_RECIPES, COMPONENT_RECIPES, EQUIPMENT_RECIPES } from "@/lib/constants";

type CraftingTab = "smelt" | "component" | "equipment";

interface CraftingPanelProps {
  engine: GameEngine;
  state: GameState;
}

export function CraftingPanel({ engine, state }: CraftingPanelProps) {
  const [tab, setTab] = useState<CraftingTab>("smelt");
  const [visible, setVisible] = useState(false);

  if (!visible) {
    return (
      <button
        onClick={() => setVisible(true)}
        className="pointer-events-auto rounded-xl border border-ash/40 bg-shadow/85 px-4 py-2 text-sm font-medium text-smoke backdrop-blur-md transition-colors hover:text-parchment"
      >
        <Hammer className="mr-1.5 inline size-4" />
        Craft
      </button>
    );
  }

  return (
    <div className="pointer-events-auto w-72 rounded-xl border border-ash/40 bg-shadow/90 backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-ash/30 px-3 py-2">
        <h3 className="font-heading text-sm font-semibold text-parchment">Crafting</h3>
        <button
          onClick={() => setVisible(false)}
          className="text-iron transition-colors hover:text-parchment"
        >
          &times;
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b border-ash/20 px-2 py-1">
        <TabButton active={tab === "smelt"} onClick={() => setTab("smelt")} icon={<Flame className="size-3.5" />} label="Smelt" />
        <TabButton active={tab === "component"} onClick={() => setTab("component")} icon={<Hammer className="size-3.5" />} label="Parts" />
        <TabButton active={tab === "equipment"} onClick={() => setTab("equipment")} icon={<Swords className="size-3.5" />} label="Equip" />
      </div>

      {/* Recipe list */}
      <div className="max-h-60 overflow-y-auto p-2">
        {tab === "smelt" && SMELTING_RECIPES.map((recipe) => (
          <SmeltingRow
            key={recipe.id}
            recipe={recipe}
            canCraft={engine.getResources().hasOres(recipe.inputs)}
            onCraft={() => engine.startSmelting(recipe)}
          />
        ))}
        {tab === "component" && COMPONENT_RECIPES.map((recipe) => (
          <ComponentRow
            key={recipe.id}
            recipe={recipe}
            canCraft={engine.getResources().hasIngots(recipe.inputs)}
            onCraft={() => engine.startComponentCraft(recipe)}
          />
        ))}
        {tab === "equipment" && EQUIPMENT_RECIPES.map((recipe) => (
          <EquipmentRow
            key={recipe.id}
            recipe={recipe}
            canCraft={engine.getResources().hasComponents(recipe.inputs)}
            onCraft={() => engine.startEquipmentCraft(recipe)}
            goldValue={recipe.goldValue}
          />
        ))}
      </div>

      {/* Queue count */}
      <div className="border-t border-ash/20 px-3 py-1.5 text-center text-[10px] text-iron">
        {state.craftingQueue.length} item{state.craftingQueue.length !== 1 ? "s" : ""} in queue
      </div>
    </div>
  );
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

function TabButton({ active, onClick, icon, label }: TabButtonProps) {
  return (
    <button
      onClick={onClick}
      className={clsx(
        "flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium transition-colors",
        active ? "bg-ember/10 text-ember" : "text-iron hover:text-smoke"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function SmeltingRow({ recipe, canCraft, onCraft }: { recipe: SmeltingRecipe; canCraft: boolean; onCraft: () => void }) {
  const inputs = Object.entries(recipe.inputs).map(([type, amt]) => `${amt} ${type}`).join(", ");
  return (
    <div className="mb-1 flex items-center justify-between rounded-lg border border-ash/20 bg-steel/30 px-2 py-1.5">
      <div className="flex flex-col">
        <span className="text-xs font-medium text-parchment">{recipe.name}</span>
        <span className="text-[10px] text-iron">{inputs}</span>
        <span className="text-[10px] text-iron">{formatDuration(recipe.durationMs)}</span>
      </div>
      <Button size="sm" disabled={!canCraft} onClick={onCraft} className="h-6 px-2 text-[10px]">
        Smelt
      </Button>
    </div>
  );
}

function ComponentRow({ recipe, canCraft, onCraft }: { recipe: ComponentRecipe; canCraft: boolean; onCraft: () => void }) {
  const inputs = Object.entries(recipe.inputs).map(([type, amt]) => `${amt} ${type}`).join(", ");
  return (
    <div className="mb-1 flex items-center justify-between rounded-lg border border-ash/20 bg-steel/30 px-2 py-1.5">
      <div className="flex flex-col">
        <span className="text-xs font-medium text-parchment">{recipe.name}</span>
        <span className="text-[10px] text-iron">{inputs} ingots</span>
        <span className="text-[10px] text-iron">{formatDuration(recipe.durationMs)}</span>
      </div>
      <Button size="sm" disabled={!canCraft} onClick={onCraft} className="h-6 px-2 text-[10px]">
        Craft
      </Button>
    </div>
  );
}

function EquipmentRow({ recipe, canCraft, onCraft, goldValue }: { recipe: EquipmentRecipe; canCraft: boolean; onCraft: () => void; goldValue: number }) {
  const inputs = Object.entries(recipe.inputs).map(([type, amt]) => `${amt} ${type.replace("_", " ")}`).join(", ");
  return (
    <div className="mb-1 flex items-center justify-between rounded-lg border border-ash/20 bg-steel/30 px-2 py-1.5">
      <div className="flex flex-col">
        <span className="text-xs font-medium text-parchment">{recipe.name}</span>
        <span className="text-[10px] text-iron">{inputs}</span>
        <span className="text-[10px] text-molten">{goldValue}g value</span>
      </div>
      <Button size="sm" disabled={!canCraft} onClick={onCraft} className="h-6 px-2 text-[10px]">
        Forge
      </Button>
    </div>
  );
}
