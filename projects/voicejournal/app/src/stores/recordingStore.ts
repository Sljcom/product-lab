import { create } from "zustand";

type RecordingStatus = "idle" | "recording" | "processing" | "done" | "error";

interface RecordingState {
  status: RecordingStatus;
  audioBlob: Blob | null;
  duration: number;
  errorMessage: string | null;
  setStatus: (status: RecordingStatus) => void;
  setAudioBlob: (blob: Blob | null) => void;
  setDuration: (duration: number) => void;
  setError: (message: string) => void;
  reset: () => void;
}

export const useRecordingStore = create<RecordingState>((set) => ({
  status: "idle",
  audioBlob: null,
  duration: 0,
  errorMessage: null,
  setStatus: (status) => set({ status, errorMessage: null }),
  setAudioBlob: (audioBlob) => set({ audioBlob }),
  setDuration: (duration) => set({ duration }),
  setError: (errorMessage) => set({ status: "error", errorMessage }),
  reset: () =>
    set({
      status: "idle",
      audioBlob: null,
      duration: 0,
      errorMessage: null,
    }),
}));
