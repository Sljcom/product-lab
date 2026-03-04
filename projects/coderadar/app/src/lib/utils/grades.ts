export type Grade = "A" | "B" | "C" | "D" | "F";

export type Severity = "critical" | "high" | "medium" | "low";

interface GradeInfo {
  grade: Grade;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  glowColor: string;
}

const GRADE_THRESHOLDS: { min: number; grade: Grade }[] = [
  { min: 90, grade: "A" },
  { min: 75, grade: "B" },
  { min: 60, grade: "C" },
  { min: 40, grade: "D" },
  { min: 0, grade: "F" },
];

export function scoreToGrade(score: number): Grade {
  const clamped = Math.max(0, Math.min(100, score));
  const entry = GRADE_THRESHOLDS.find((t) => clamped >= t.min);
  return entry?.grade ?? "F";
}

export function getGradeInfo(grade: Grade): GradeInfo {
  const map: Record<Grade, GradeInfo> = {
    A: {
      grade: "A",
      label: "Excellent",
      color: "text-grade-a",
      bgColor: "bg-grade-a/10",
      borderColor: "border-grade-a/30",
      textColor: "text-grade-a",
      glowColor: "shadow-grade-a/20",
    },
    B: {
      grade: "B",
      label: "Good",
      color: "text-grade-b",
      bgColor: "bg-grade-b/10",
      borderColor: "border-grade-b/30",
      textColor: "text-grade-b",
      glowColor: "shadow-grade-b/20",
    },
    C: {
      grade: "C",
      label: "Needs Attention",
      color: "text-grade-c",
      bgColor: "bg-grade-c/10",
      borderColor: "border-grade-c/30",
      textColor: "text-grade-c",
      glowColor: "shadow-grade-c/20",
    },
    D: {
      grade: "D",
      label: "Significant Risks",
      color: "text-grade-d",
      bgColor: "bg-grade-d/10",
      borderColor: "border-grade-d/30",
      textColor: "text-grade-d",
      glowColor: "shadow-grade-d/20",
    },
    F: {
      grade: "F",
      label: "Critical Issues",
      color: "text-grade-f",
      bgColor: "bg-grade-f/10",
      borderColor: "border-grade-f/30",
      textColor: "text-grade-f",
      glowColor: "shadow-grade-f/20",
    },
  };
  return map[grade];
}

export function getScoreLabel(score: number): string {
  if (score >= 80) return "Ship with Confidence";
  if (score >= 60) return "Needs Attention";
  if (score >= 40) return "Significant Risks";
  return "Critical Issues Found";
}

export function getScoreColor(score: number): string {
  if (score >= 90) return "text-grade-a";
  if (score >= 75) return "text-grade-b";
  if (score >= 60) return "text-grade-c";
  if (score >= 40) return "text-grade-d";
  return "text-grade-f";
}

export function getScoreHex(score: number): string {
  if (score >= 90) return "#10B981";
  if (score >= 75) return "#06B6D4";
  if (score >= 60) return "#F59E0B";
  if (score >= 40) return "#F97316";
  return "#EF4444";
}

export function getSeverityColor(severity: Severity): string {
  const map: Record<Severity, string> = {
    critical: "text-severity-critical",
    high: "text-severity-high",
    medium: "text-severity-medium",
    low: "text-severity-low",
  };
  return map[severity];
}

export function getSeverityBg(severity: Severity): string {
  const map: Record<Severity, string> = {
    critical: "bg-severity-critical/10 text-severity-critical",
    high: "bg-severity-high/10 text-severity-high",
    medium: "bg-severity-medium/10 text-severity-medium",
    low: "bg-severity-low/10 text-severity-low",
  };
  return map[severity];
}
