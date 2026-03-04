import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { GeneratedQuestion } from "@/types/quiz";

export function useGenerateQuiz() {
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate(topic: string, count: number, difficulty: string): Promise<GeneratedQuestion[]> {
    setGenerating(true);
    setError(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke("generate-quiz", {
        body: { topic, count, difficulty },
      });

      if (fnError) throw fnError;

      const result = data as { questions: GeneratedQuestion[] };
      return result.questions;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate quiz";
      setError(message);
      return [];
    } finally {
      setGenerating(false);
    }
  }

  return { generate, generating, error };
}
