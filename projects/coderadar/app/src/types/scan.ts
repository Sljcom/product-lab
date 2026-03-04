import type { Grade, Severity } from "@/lib/utils/grades";

export interface ScanResult {
  id: string;
  repoId: string;
  status: "pending" | "running" | "completed" | "failed";
  shipConfidenceScore: number | null;
  securityScore: number | null;
  dependencyScore: number | null;
  maintainabilityScore: number | null;
  testCoverageScore: number | null;
  securityGrade: Grade | null;
  dependencyGrade: Grade | null;
  maintainabilityGrade: Grade | null;
  testCoverageGrade: Grade | null;
  securityFindings: Finding[];
  dependencyFindings: Finding[];
  maintainabilityFindings: Finding[];
  testCoverageFindings: Finding[];
  summaryText: string | null;
  scanDurationMs: number | null;
  triggeredBy: "manual" | "scheduled" | "webhook";
  createdAt: string;
  completedAt: string | null;
}

export interface Finding {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  category: ScanCategory;
  filePath: string | null;
  lineNumber: number | null;
  businessImpact: string;
  recommendation: string;
}

export type ScanCategory =
  | "security"
  | "dependencies"
  | "maintainability"
  | "test-coverage";

export interface CategoryScore {
  category: ScanCategory;
  score: number;
  grade: Grade;
  findings: Finding[];
  label: string;
  previousScore: number | null;
}
