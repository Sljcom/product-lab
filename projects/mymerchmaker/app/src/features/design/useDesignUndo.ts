"use client";

import { create } from "zustand";
import { useDesign } from "./useDesign";
import type { BlendMode } from "./useDesign";
import type { AIStyle } from "@/types/design";

/** Snapshot of the undoable parts of design state */
interface DesignSnapshot {
  designImageUrl: string | null;
  originalImageUrl: string | null;
  aiPrompt: string | null;
  aiStyle: AIStyle | null;
  isAiGenerated: boolean;
  position: {
    x: number;
    y: number;
    width: number;
    height: number;
    rotation: number;
  };
  textOverlay: {
    text: string;
    fontFamily: string;
    fontSize: number;
    color: string;
    position: {
      x: number;
      y: number;
      width: number;
      height: number;
      rotation: number;
    };
  } | null;
  blendMode: BlendMode;
  designOpacity: number;
}

interface DesignUndoState {
  past: DesignSnapshot[];
  future: DesignSnapshot[];
  /** Whether the current change was caused by undo/redo (skip recording) */
  _isUndoRedoing: boolean;

  undo: () => void;
  redo: () => void;
  pushSnapshot: (snapshot: DesignSnapshot) => void;
  clearHistory: () => void;
  canUndo: () => boolean;
  canRedo: () => boolean;
}

const MAX_HISTORY = 30;

function takeSnapshot(): DesignSnapshot {
  const s = useDesign.getState();
  return {
    designImageUrl: s.designImageUrl,
    originalImageUrl: s.originalImageUrl,
    aiPrompt: s.aiPrompt,
    aiStyle: s.aiStyle,
    isAiGenerated: s.isAiGenerated,
    position: { ...s.position },
    textOverlay: s.textOverlay
      ? {
          ...s.textOverlay,
          position: { ...s.textOverlay.position },
        }
      : null,
    blendMode: s.blendMode,
    designOpacity: s.designOpacity,
  };
}

function applySnapshot(snapshot: DesignSnapshot) {
  const { savedAt } = useDesign.getState();
  // Apply all fields from snapshot without triggering individual setters
  // (which would cause additional history entries)
  useDesign.setState({
    designImageUrl: snapshot.designImageUrl,
    originalImageUrl: snapshot.originalImageUrl,
    aiPrompt: snapshot.aiPrompt,
    aiStyle: snapshot.aiStyle,
    isAiGenerated: snapshot.isAiGenerated,
    position: { ...snapshot.position },
    textOverlay: snapshot.textOverlay
      ? {
          ...snapshot.textOverlay,
          position: { ...snapshot.textOverlay.position },
        }
      : null,
    blendMode: snapshot.blendMode,
    designOpacity: snapshot.designOpacity,
    savedAt, // Keep the savedAt timestamp
  });
}

function snapshotsEqual(a: DesignSnapshot, b: DesignSnapshot): boolean {
  return (
    a.designImageUrl === b.designImageUrl &&
    a.originalImageUrl === b.originalImageUrl &&
    a.aiPrompt === b.aiPrompt &&
    a.aiStyle === b.aiStyle &&
    a.isAiGenerated === b.isAiGenerated &&
    a.position.x === b.position.x &&
    a.position.y === b.position.y &&
    a.position.width === b.position.width &&
    a.position.height === b.position.height &&
    a.position.rotation === b.position.rotation &&
    a.textOverlay?.text === b.textOverlay?.text &&
    a.textOverlay?.fontFamily === b.textOverlay?.fontFamily &&
    a.textOverlay?.fontSize === b.textOverlay?.fontSize &&
    a.textOverlay?.color === b.textOverlay?.color &&
    a.blendMode === b.blendMode &&
    a.designOpacity === b.designOpacity
  );
}

export const useDesignUndo = create<DesignUndoState>()((set, get) => ({
  past: [],
  future: [],
  _isUndoRedoing: false,

  pushSnapshot: (snapshot) => {
    set((state) => {
      // Don't record if we're in the middle of undo/redo
      if (state._isUndoRedoing) return state;

      // Don't record if identical to the last entry
      const lastPast = state.past[state.past.length - 1];
      if (lastPast && snapshotsEqual(lastPast, snapshot)) return state;

      const newPast = [...state.past, snapshot].slice(-MAX_HISTORY);
      return { past: newPast, future: [] };
    });
  },

  undo: () => {
    const { past } = get();
    const previousSnapshot = past[past.length - 1];
    if (!previousSnapshot) return;

    const currentSnapshot = takeSnapshot();

    set({ _isUndoRedoing: true, past: past.slice(0, -1), future: [currentSnapshot, ...get().future] });
    applySnapshot(previousSnapshot);
    set({ _isUndoRedoing: false });
  },

  redo: () => {
    const { future } = get();
    const nextSnapshot = future[0];
    if (!nextSnapshot) return;

    const currentSnapshot = takeSnapshot();

    set({ _isUndoRedoing: true, future: future.slice(1), past: [...get().past, currentSnapshot] });
    applySnapshot(nextSnapshot);
    set({ _isUndoRedoing: false });
  },

  clearHistory: () => set({ past: [], future: [] }),

  canUndo: () => get().past.length > 0,
  canRedo: () => get().future.length > 0,
}));

// Subscribe to design store changes and auto-record snapshots.
// We debounce position changes since dragging produces many rapid updates.
let positionDebounceTimer: ReturnType<typeof setTimeout> | null = null;
let lastRecordedSnapshot: DesignSnapshot | null = null;

useDesign.subscribe((state, prevState) => {
  // Skip if undo/redo is in progress
  if (useDesignUndo.getState()._isUndoRedoing) return;

  // Skip non-undoable changes (productId, isProcessing)
  const undoableChanged =
    state.designImageUrl !== prevState.designImageUrl ||
    state.originalImageUrl !== prevState.originalImageUrl ||
    state.aiPrompt !== prevState.aiPrompt ||
    state.aiStyle !== prevState.aiStyle ||
    state.isAiGenerated !== prevState.isAiGenerated ||
    state.textOverlay !== prevState.textOverlay ||
    state.position !== prevState.position ||
    state.blendMode !== prevState.blendMode ||
    state.designOpacity !== prevState.designOpacity;

  if (!undoableChanged) return;

  // For position/opacity-only changes, debounce (dragging/sliding produces many updates)
  const continuousOnlyChanged =
    (state.position !== prevState.position || state.designOpacity !== prevState.designOpacity) &&
    state.designImageUrl === prevState.designImageUrl &&
    state.originalImageUrl === prevState.originalImageUrl &&
    state.textOverlay === prevState.textOverlay &&
    state.aiStyle === prevState.aiStyle &&
    state.blendMode === prevState.blendMode;

  // Capture the previous state as the snapshot to record
  const snapshotToRecord: DesignSnapshot = {
    designImageUrl: prevState.designImageUrl,
    originalImageUrl: prevState.originalImageUrl,
    aiPrompt: prevState.aiPrompt,
    aiStyle: prevState.aiStyle,
    isAiGenerated: prevState.isAiGenerated,
    position: { ...prevState.position },
    textOverlay: prevState.textOverlay
      ? { ...prevState.textOverlay, position: { ...prevState.textOverlay.position } }
      : null,
    blendMode: prevState.blendMode,
    designOpacity: prevState.designOpacity,
  };

  if (continuousOnlyChanged) {
    // For drag/resize, only record the snapshot that was in place before dragging started.
    // Use debouncing: save the first pre-drag snapshot, then wait until dragging stops.
    if (positionDebounceTimer === null) {
      // First change in a drag sequence — save the pre-drag state
      lastRecordedSnapshot = snapshotToRecord;
    }
    if (positionDebounceTimer !== null) clearTimeout(positionDebounceTimer);
    positionDebounceTimer = setTimeout(() => {
      if (lastRecordedSnapshot) {
        useDesignUndo.getState().pushSnapshot(lastRecordedSnapshot);
        lastRecordedSnapshot = null;
      }
      positionDebounceTimer = null;
    }, 400);
  } else {
    // Non-position change — record immediately
    // If there's a pending position debounce, flush it first
    if (positionDebounceTimer !== null) {
      clearTimeout(positionDebounceTimer);
      positionDebounceTimer = null;
      if (lastRecordedSnapshot) {
        useDesignUndo.getState().pushSnapshot(lastRecordedSnapshot);
        lastRecordedSnapshot = null;
      }
    }
    useDesignUndo.getState().pushSnapshot(snapshotToRecord);
  }
});
