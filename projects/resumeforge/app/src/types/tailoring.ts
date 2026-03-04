import type { KeywordAnalysis, ParsedResume } from "./database";

export type TailoringStatus = "idle" | "parsing" | "analyzing" | "tailoring" | "complete" | "error";

export interface TailoringState {
  status: TailoringStatus;
  resumeText: string | null;
  parsedResume: ParsedResume | null;
  jobDescription: string | null;
  extractedKeywords: string[];
  originalScore: number | null;
  tailoredScore: number | null;
  tailoredText: string | null;
  keywords: KeywordAnalysis | null;
  error: string | null;
}

export interface TailorRequest {
  resumeText: string;
  jobDescription: string;
  sessionToken?: string;
}

export interface TailorResponse {
  tailoredText: string;
  originalScore: number;
  tailoredScore: number;
  keywords: KeywordAnalysis;
  jobTitle: string | null;
  companyName: string | null;
}

export interface ParseRequest {
  file?: File;
  text?: string;
}

export interface ParseResponse {
  rawText: string;
  parsed: ParsedResume;
}

export interface ScoreRequest {
  resumeText: string;
  jobDescription: string;
}

export interface ScoreResponse {
  score: number;
  keywords: KeywordAnalysis;
}

export interface DownloadRequest {
  tailoredText: string;
  template: string;
  format: "pdf" | "docx";
  contactInfo?: {
    name?: string;
    email?: string;
    phone?: string;
  };
}

export const FREE_TIER_LIMIT = 3;
export const SESSION_TOKEN_KEY = "rf_session_token";
