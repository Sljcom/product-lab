import { create } from 'zustand'

interface RecordingState {
  isRecording: boolean
  transcript: string
  interimTranscript: string
  duration: number // seconds
  entryType: 'voice' | 'text'
  setRecording: (isRecording: boolean) => void
  setTranscript: (transcript: string) => void
  setInterimTranscript: (interim: string) => void
  setDuration: (duration: number) => void
  setEntryType: (type: 'voice' | 'text') => void
  reset: () => void
}

export const useRecordingStore = create<RecordingState>((set) => ({
  isRecording: false,
  transcript: '',
  interimTranscript: '',
  duration: 0,
  entryType: 'voice',
  setRecording: (isRecording) => set({ isRecording }),
  setTranscript: (transcript) => set({ transcript }),
  setInterimTranscript: (interimTranscript) => set({ interimTranscript }),
  setDuration: (duration) => set({ duration }),
  setEntryType: (entryType) => set({ entryType }),
  reset: () => set({ isRecording: false, transcript: '', interimTranscript: '', duration: 0 }),
}))
