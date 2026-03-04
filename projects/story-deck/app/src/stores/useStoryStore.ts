import { create } from "zustand";
import type { StoryNode } from "@/types/story";

interface StoryDraftState {
  selectedNodeId: string | null;
  isSaving: boolean;
  lastSaved: Date | null;
  pendingChanges: Record<string, Partial<StoryNode>>;
  setSelectedNode: (id: string | null) => void;
  setSaving: (saving: boolean) => void;
  setLastSaved: (date: Date) => void;
  queueChange: (nodeId: string, changes: Partial<StoryNode>) => void;
  clearChanges: () => void;
}

export const useStoryStore = create<StoryDraftState>((set) => ({
  selectedNodeId: null,
  isSaving: false,
  lastSaved: null,
  pendingChanges: {},
  setSelectedNode: (selectedNodeId) => set({ selectedNodeId }),
  setSaving: (isSaving) => set({ isSaving }),
  setLastSaved: (lastSaved) => set({ lastSaved }),
  queueChange: (nodeId, changes) =>
    set((state) => ({
      pendingChanges: {
        ...state.pendingChanges,
        [nodeId]: { ...state.pendingChanges[nodeId], ...changes },
      },
    })),
  clearChanges: () => set({ pendingChanges: {} }),
}));
