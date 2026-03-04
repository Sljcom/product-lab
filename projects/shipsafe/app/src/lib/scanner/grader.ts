import type { Finding, Grade } from "@/types/scan";

interface GradeResult {
  grade: Grade;
  score: number;
}

const SEVERITY_WEIGHTS = {
  critical: 15,
  warning: 5,
  info: 0,
} as const;

export function calculateGrade(findings: Finding[]): GradeResult {
  const totalDeductions = findings.reduce(
    (sum, f) => sum + SEVERITY_WEIGHTS[f.severity],
    0
  );

  const score = Math.max(0, Math.min(100, 100 - totalDeductions));

  let grade: Grade;
  if (score >= 95) grade = "A+";
  else if (score >= 85) grade = "A";
  else if (score >= 78) grade = "B+";
  else if (score >= 70) grade = "B";
  else if (score >= 63) grade = "C+";
  else if (score >= 55) grade = "C";
  else if (score >= 40) grade = "D";
  else grade = "F";

  return { grade, score };
}
