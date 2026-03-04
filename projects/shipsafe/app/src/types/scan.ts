export type Severity = "critical" | "warning" | "info";

export type Grade = "A+" | "A" | "B+" | "B" | "C+" | "C" | "D" | "F";

export type SourceType = "paste" | "upload" | "github";

export type BuilderTool = "cursor" | "lovable" | "bolt" | "replit" | "other";

export interface Finding {
  id: string;
  ruleId: string;
  severity: Severity;
  title: string;
  description: string;
  impact: string;
  fixInstructions: string;
  fixCode: string;
  fileName: string;
  lineNumber: number | null;
}

export interface ScanResult {
  id: string;
  grade: Grade;
  score: number;
  criticalCount: number;
  warningCount: number;
  safeCount: number;
  findings: Finding[];
  sourceType: SourceType;
  fileCount: number;
  createdAt: string;
}

export interface ScanRequest {
  files: FileInput[];
}

export interface FileInput {
  name: string;
  content: string;
  language?: string;
}

export interface ScanHistoryItem {
  id: string;
  grade: Grade;
  score: number;
  criticalCount: number;
  warningCount: number;
  safeCount: number;
  sourceType: SourceType;
  fileCount: number;
  createdAt: string;
}
