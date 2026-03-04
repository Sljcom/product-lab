import { Pencil, Eraser, PaintBucket, Pipette, Undo2, Redo2, Grid3x3, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Tooltip } from "@/components/ui/Tooltip";
import type { DrawingTool } from "@/types/game";

interface ToolBarProps {
  currentTool: DrawingTool;
  onToolSelect: (tool: DrawingTool) => void;
  showGrid: boolean;
  onToggleGrid: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onClear: () => void;
  orientation?: "horizontal" | "vertical";
}

const drawingTools: { tool: DrawingTool; icon: typeof Pencil; label: string; shortcut: string }[] = [
  { tool: "pencil", icon: Pencil, label: "Pencil", shortcut: "1" },
  { tool: "eraser", icon: Eraser, label: "Eraser", shortcut: "2" },
  { tool: "fill", icon: PaintBucket, label: "Fill Bucket", shortcut: "3" },
  { tool: "eyedropper", icon: Pipette, label: "Eyedropper", shortcut: "4" },
];

export function ToolBar({
  currentTool, onToolSelect, showGrid, onToggleGrid,
  canUndo, canRedo, onUndo, onRedo, onClear, orientation = "horizontal",
}: ToolBarProps) {
  const isVertical = orientation === "vertical";

  return (
    <div className={cn(
      "flex gap-1 p-2 bg-charcoal rounded-xl border border-dim",
      isVertical ? "flex-col" : "flex-row flex-wrap"
    )}>
      {drawingTools.map(({ tool, icon: Icon, label, shortcut }) => (
        <Tooltip key={tool} content={`${label} (${shortcut})`} side={isVertical ? "right" : "bottom"}>
          <button
            onClick={() => onToolSelect(tool)}
            aria-pressed={currentTool === tool}
            aria-label={label}
            className={cn(
              "p-2.5 rounded-lg transition-all duration-150",
              currentTool === tool
                ? "bg-cyan/20 text-cyan"
                : "text-ash hover:text-white hover:bg-slate"
            )}
          >
            <Icon size={18} />
          </button>
        </Tooltip>
      ))}
      <div className={cn("my-1 border-dim", isVertical ? "border-t w-full" : "border-l h-6 self-center mx-1")} />
      <Tooltip content="Undo (Z)" side={isVertical ? "right" : "bottom"}>
        <button
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Undo"
          className="p-2.5 rounded-lg text-ash hover:text-white hover:bg-slate transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Undo2 size={18} />
        </button>
      </Tooltip>
      <Tooltip content="Redo (X)" side={isVertical ? "right" : "bottom"}>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          aria-label="Redo"
          className="p-2.5 rounded-lg text-ash hover:text-white hover:bg-slate transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Redo2 size={18} />
        </button>
      </Tooltip>
      <Tooltip content="Toggle Grid (G)" side={isVertical ? "right" : "bottom"}>
        <button
          onClick={onToggleGrid}
          aria-pressed={showGrid}
          aria-label="Toggle grid"
          className={cn(
            "p-2.5 rounded-lg transition-colors",
            showGrid ? "text-cyan bg-cyan/10" : "text-ash hover:text-white hover:bg-slate"
          )}
        >
          <Grid3x3 size={18} />
        </button>
      </Tooltip>
      <Tooltip content="Clear Canvas" side={isVertical ? "right" : "bottom"}>
        <button
          onClick={onClear}
          aria-label="Clear canvas"
          className="p-2.5 rounded-lg text-ash hover:text-hot-red hover:bg-hot-red/10 transition-colors"
        >
          <Trash2 size={18} />
        </button>
      </Tooltip>
    </div>
  );
}
