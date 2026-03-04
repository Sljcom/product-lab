import { ChevronDown, ChevronRight, Pickaxe } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";
import { formatNumber } from "@/lib/format";
import type { ResourceInventory, OreType } from "@/engine/types";

interface ResourcePanelProps {
  inventory: ResourceInventory;
  oreCapacity: number;
  onMineOre: (type: OreType) => void;
}

const ORE_COLORS: Record<OreType, string> = {
  iron: "text-iron",
  copper: "text-ember-light",
  tin: "text-smoke",
  gold: "text-molten",
  mithril: "text-mithril",
};

const ORE_BG_COLORS: Record<OreType, string> = {
  iron: "bg-iron/20",
  copper: "bg-ember/20",
  tin: "bg-smoke/20",
  gold: "bg-molten/20",
  mithril: "bg-mithril/20",
};

export function ResourcePanel({ inventory, oreCapacity, onMineOre }: ResourcePanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>("ores");

  return (
    <div className="pointer-events-auto flex w-52 flex-col gap-1 rounded-r-xl border-r border-ash/40 bg-shadow/85 p-2 backdrop-blur-md lg:w-56">
      <h3 className="px-2 font-heading text-xs font-semibold uppercase tracking-wider text-iron">
        Resources
      </h3>

      {/* Ores */}
      <SectionToggle
        label="Ores"
        expanded={expandedSection === "ores"}
        onToggle={() => setExpandedSection(expandedSection === "ores" ? null : "ores")}
      />
      {expandedSection === "ores" && (
        <div className="flex flex-col gap-0.5 pl-1">
          {(Object.entries(inventory.ores) as [OreType, number][]).map(([type, amount]) => (
            <button
              key={type}
              onClick={() => onMineOre(type)}
              className={clsx(
                "flex items-center justify-between rounded-lg px-2 py-1 text-xs transition-colors",
                "hover:bg-ash/40 active:bg-ash/60",
                ORE_COLORS[type]
              )}
            >
              <span className="flex items-center gap-1.5">
                <OreIcon type={type} />
                <span className="capitalize">{type}</span>
              </span>
              <span className="font-mono">
                {formatNumber(amount)}/{formatNumber(oreCapacity)}
              </span>
            </button>
          ))}
          <div className="flex items-center gap-1 px-2 pt-1 text-[10px] text-iron">
            <Pickaxe className="size-3" />
            Click an ore to mine
          </div>
        </div>
      )}

      {/* Ingots */}
      <SectionToggle
        label="Ingots"
        expanded={expandedSection === "ingots"}
        onToggle={() => setExpandedSection(expandedSection === "ingots" ? null : "ingots")}
      />
      {expandedSection === "ingots" && (
        <div className="flex flex-col gap-0.5 pl-1">
          {Object.entries(inventory.ingots).map(([type, amount]) => (
            <div key={type} className="flex items-center justify-between rounded-lg px-2 py-1 text-xs text-smoke">
              <span className="capitalize">{type}</span>
              <span className="font-mono">{formatNumber(amount)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Components */}
      <SectionToggle
        label="Components"
        expanded={expandedSection === "components"}
        onToggle={() => setExpandedSection(expandedSection === "components" ? null : "components")}
      />
      {expandedSection === "components" && (
        <div className="flex flex-col gap-0.5 pl-1">
          {Object.entries(inventory.components).map(([type, amount]) => (
            <div key={type} className="flex items-center justify-between rounded-lg px-2 py-1 text-xs text-smoke">
              <span className="capitalize">{type.replace("_", " ")}</span>
              <span className="font-mono">{formatNumber(amount)}</span>
            </div>
          ))}
        </div>
      )}

      {/* Equipment */}
      <SectionToggle
        label="Equipment"
        expanded={expandedSection === "equipment"}
        onToggle={() => setExpandedSection(expandedSection === "equipment" ? null : "equipment")}
      />
      {expandedSection === "equipment" && (
        <div className="flex flex-col gap-0.5 pl-1">
          {Object.entries(inventory.equipment).map(([type, amount]) => (
            <div key={type} className="flex items-center justify-between rounded-lg px-2 py-1 text-xs text-smoke">
              <span className="capitalize">{type}</span>
              <span className="font-mono text-molten">{formatNumber(amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

interface SectionToggleProps {
  label: string;
  expanded: boolean;
  onToggle: () => void;
}

function SectionToggle({ label, expanded, onToggle }: SectionToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-smoke transition-colors hover:text-parchment"
    >
      {expanded ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
      {label}
    </button>
  );
}

function OreIcon({ type }: { type: OreType }) {
  return (
    <span className={clsx("inline-block size-3 rounded-sm", ORE_BG_COLORS[type])} />
  );
}
