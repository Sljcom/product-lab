import { useCallback } from "react";
import { supabase } from "@/lib/supabase";
import { useRecordingStore } from "@/stores/recordingStore";
import { useAuthStore } from "@/stores/authStore";
import type { MoodType } from "@/types/entry";
import type { Entry } from "@/types/entry";

interface TranscriptionResult {
  transcription: string;
  formatted_entry: string;
  mood_primary: MoodType;
  mood_secondary: MoodType[];
  mood_intensity: number;
}

// Simulated local transcription + mood analysis for MVP
// In production, this calls Whisper API via Supabase Edge Function
async function transcribeAndAnalyze(
  _audioBlob: Blob
): Promise<TranscriptionResult> {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // MVP: Return a placeholder that demonstrates the flow
  // In production: send audioBlob to edge function → Whisper API → GPT-4o-mini
  return {
    transcription:
      "This is a demo transcription. In production, your voice would be transcribed by Whisper AI and analyzed for mood patterns.",
    formatted_entry:
      "This is a demo transcription. In production, your voice would be transcribed by Whisper AI and analyzed for mood patterns.",
    mood_primary: "calm",
    mood_secondary: ["neutral"],
    mood_intensity: 0.5,
  };
}

export function useTranscription() {
  const { audioBlob, duration, setStatus, setError } = useRecordingStore();
  const profile = useAuthStore((s) => s.profile);

  const processRecording = useCallback(async (): Promise<Entry | null> => {
    if (!audioBlob || !profile) return null;

    setStatus("processing");

    try {
      const result = await transcribeAndAnalyze(audioBlob);

      const { data, error } = await supabase
        .from("entries")
        .insert({
          user_id: profile.id,
          transcription: result.transcription,
          formatted_entry: result.formatted_entry,
          mood_primary: result.mood_primary,
          mood_secondary: result.mood_secondary,
          mood_intensity: result.mood_intensity,
          tags: [],
          duration_seconds: duration,
        })
        .select()
        .single();

      if (error) throw error;

      setStatus("done");
      return data as Entry;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to process recording";
      setError(message);
      return null;
    }
  }, [audioBlob, duration, profile, setStatus, setError]);

  return { processRecording };
}
