import { useEffect, useCallback } from "react";
import { useGameStore } from "@/stores/gameStore";
import { useCanvas } from "@/hooks/useCanvas";
import { useShopStore } from "@/stores/shopStore";
import { PixelCanvas } from "@/components/canvas/PixelCanvas";
import { ColorPalette } from "@/components/canvas/ColorPalette";
import { ToolBar } from "@/components/canvas/ToolBar";
import { Timer } from "@/components/ui/Timer";
import { TIMER_DURATION } from "@/lib/constants";

interface DrawingPhaseProps {
  onTimeUp: () => void;
}

export function DrawingPhase({ onTimeUp }: DrawingPhaseProps) {
  const {
    prompt,
    timeRemaining,
    setTimeRemaining,
    setPlayerGrid,
    setPhase,
  } = useGameStore();
  const { activePalette } = useShopStore();

  const {
    grid,
    currentTool,
    currentColor,
    showGrid,
    canUndo,
    canRedo,
    setCurrentTool,
    setCurrentColor,
    setShowGrid,
    placePixel,
    pickColor,
    undo,
    redo,
    clearCanvas,
  } = useCanvas();

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) {
      setPlayerGrid(grid);
      setPhase("voting");
      onTimeUp();
      return;
    }
    const timer = setTimeout(() => setTimeRemaining(timeRemaining - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeRemaining, grid, setPlayerGrid, setPhase, setTimeRemaining, onTimeUp]);

  // Initialize timer
  useEffect(() => {
    setTimeRemaining(TIMER_DURATION);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handlePixelClick = useCallback(
    (row: number, col: number) => {
      placePixel(row, col);
    },
    [placePixel]
  );

  const handleColorPick = useCallback(
    (row: number, col: number) => {
      pickColor(row, col, grid);
    },
    [grid, pickColor]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case "p": setCurrentTool("pencil"); break;
        case "e": setCurrentTool("eraser"); break;
        case "f": setCurrentTool("fill"); break;
        case "i": setCurrentTool("eyedropper"); break;
        case "g": setShowGrid(!showGrid); break;
        case "z":
          if (e.shiftKey) redo();
          else undo();
          break;
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [setCurrentTool, setShowGrid, showGrid, undo, redo]);

  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 max-w-5xl mx-auto">
      {/* Header: prompt + timer */}
      <div className="flex flex-col items-center gap-2 lg:hidden">
        <p className="text-ash text-xs font-sans uppercase tracking-widest">Draw:</p>
        <p className="font-pixel text-lg text-white">{prompt?.toUpperCase()}</p>
        <Timer seconds={timeRemaining} />
      </div>

      {/* Toolbar (left on desktop, top on mobile) */}
      <div className="flex lg:flex-col gap-2 order-2 lg:order-1">
        <ToolBar
          currentTool={currentTool}
          showGrid={showGrid}
          canUndo={canUndo}
          canRedo={canRedo}
          onToolSelect={setCurrentTool}
          onToggleGrid={() => setShowGrid(!showGrid)}
          onUndo={undo}
          onRedo={redo}
          onClear={clearCanvas}
        />
      </div>

      {/* Canvas + palette */}
      <div className="flex flex-col items-center gap-3 flex-1 order-1 lg:order-2">
        {/* Desktop: prompt + timer above canvas */}
        <div className="hidden lg:flex items-center justify-between w-full px-2">
          <div>
            <p className="text-fog text-xs font-sans uppercase tracking-widest">Draw:</p>
            <p className="font-pixel text-xl text-white">{prompt?.toUpperCase()}</p>
          </div>
          <Timer seconds={timeRemaining} />
        </div>

        <PixelCanvas
          grid={grid}
          currentTool={currentTool}
          currentColor={currentColor}
          showGrid={showGrid}
          onPixelClick={handlePixelClick}
          onColorPick={handleColorPick}
          className="w-full max-w-sm"
        />

        <ColorPalette
          palette={activePalette}
          currentColor={currentColor}
          onColorSelect={setCurrentColor}
        />
      </div>
    </div>
  );
}
