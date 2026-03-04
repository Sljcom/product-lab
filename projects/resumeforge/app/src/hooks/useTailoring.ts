"use client";

import { useState, useCallback } from "react";
import type { TailoringState } from "@/types/tailoring";
import type { KeywordAnalysis, ParsedResume } from "@/types/database";
import { getSessionToken } from "@/lib/utils";

const initialState: TailoringState = {
  status: "idle",
  resumeText: null,
  parsedResume: null,
  jobDescription: null,
  extractedKeywords: [],
  originalScore: null,
  tailoredScore: null,
  tailoredText: null,
  keywords: null,
  error: null,
};

export function useTailoring() {
  const [state, setState] = useState<TailoringState>(initialState);

  const setResumeText = useCallback((text: string, parsed?: ParsedResume) => {
    setState((prev) => ({
      ...prev,
      resumeText: text,
      parsedResume: parsed ?? null,
      status: "idle",
      error: null,
    }));
  }, []);

  const setJobDescription = useCallback((jd: string) => {
    setState((prev) => ({
      ...prev,
      jobDescription: jd,
      error: null,
    }));
  }, []);

  const parseResume = useCallback(async (formData: FormData) => {
    setState((prev) => ({ ...prev, status: "parsing", error: null }));
    try {
      const res = await fetch("/api/parse", { method: "POST", body: formData });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Failed to parse resume");
      }
      const data = await res.json();
      setState((prev) => ({
        ...prev,
        resumeText: data.rawText,
        parsedResume: data.parsed,
        status: "idle",
      }));
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to parse resume";
      setState((prev) => ({ ...prev, status: "error", error: message }));
      return null;
    }
  }, []);

  const tailor = useCallback(async () => {
    if (!state.resumeText || !state.jobDescription) return;

    setState((prev) => ({ ...prev, status: "tailoring", error: null }));
    try {
      const sessionToken = getSessionToken();
      const res = await fetch("/api/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeText: state.resumeText,
          jobDescription: state.jobDescription,
          sessionToken,
        }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error ?? "Tailoring failed");
      }

      const data = await res.json();
      setState((prev) => ({
        ...prev,
        status: "complete",
        tailoredText: data.tailoredText,
        originalScore: data.originalScore,
        tailoredScore: data.tailoredScore,
        keywords: data.keywords as KeywordAnalysis,
        extractedKeywords: [
          ...(data.keywords as KeywordAnalysis).matched,
          ...(data.keywords as KeywordAnalysis).missing,
        ],
      }));
      return data;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Tailoring failed";
      setState((prev) => ({ ...prev, status: "error", error: message }));
      return null;
    }
  }, [state.resumeText, state.jobDescription]);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  return {
    ...state,
    setResumeText,
    setJobDescription,
    parseResume,
    tailor,
    reset,
  };
}
