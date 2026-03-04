import { useState, useCallback, useRef } from "react";
import type { CanvasGrid } from "@/types/game";
import type { DrawingTool } from "@/types/game";
import {
  createEmptyGrid,
  cloneGrid,
  floodFill,
} from "@/lib/canvas-utils";
import { MAX_UNDO_STEPS, CANVAS_SIZE } from "@/lib/constants";

export function useCanvas(initialGrid?: CanvasGrid) {
  const [grid, setGrid] = useState<CanvasGrid>(initialGrid ?? createEmptyGrid);
  const [currentTool, setCurrentTool] = useState<DrawingTool>("pencil");
  const [currentColor, setCurrentColor] = useState<string>("#FF0000");
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const undoStack = useRef<CanvasGrid[]>([]);
  const redoStack = useRef<CanvasGrid[]>([]);

  const pushToHistory = useCallback((prevGrid: CanvasGrid) => {
    undoStack.current = [
      ...undoStack.current.slice(-MAX_UNDO_STEPS + 1),
      cloneGrid(prevGrid),
    ];
    redoStack.current = [];
  }, []);

  const placePixel = useCallback(
    (row: number, col: number) => {
      if (row < 0 || row >= CANVAS_SIZE || col < 0 || col >= CANVAS_SIZE) return;
      setGrid((prev) => {
        if (prev[row]?.[col] === currentColor && currentTool === "pencil") return prev;
        pushToHistory(prev);
        const next = cloneGrid(prev);
        if (currentTool === "pencil") {
          if (next[row]) next[row][col] = currentColor;
        } else if (currentTool === "eraser") {
          if (next[row]) next[row][col] = "";
        } else if (currentTool === "fill") {
          return floodFill(prev, row, col, currentColor);
        }
        return next;
      });
    },
    [currentColor, currentTool, pushToHistory]
  );

  const pickColor = useCallback((row: number, col: number, gridRef: CanvasGrid) => {
    const color = gridRef[row]?.[col];
    if (color) setCurrentColor(color);
  }, []);

  const undo = useCallback(() => {
    const prev = undoStack.current.pop();
    if (!prev) return;
    setGrid((current) => {
      redoStack.current = [...redoStack.current, cloneGrid(current)];
      return prev;
    });
  }, []);

  const redo = useCallback(() => {
    const next = redoStack.current.pop();
    if (!next) return;
    setGrid((current) => {
      undoStack.current = [...undoStack.current, cloneGrid(current)];
      return next;
    });
  }, []);

  const clearCanvas = useCallback(() => {
    setGrid((prev) => {
      pushToHistory(prev);
      return createEmptyGrid();
    });
  }, [pushToHistory]);

  const loadGrid = useCallback((newGrid: CanvasGrid) => {
    setGrid(newGrid);
    undoStack.current = [];
    redoStack.current = [];
  }, []);

  const canUndo = undoStack.current.length > 0;
  const canRedo = redoStack.current.length > 0;

  return {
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
    loadGrid,
  };
}
