import type { Finding, ScanCategory } from "@/types/scan";
import type { Severity } from "@/lib/utils/grades";

interface RawFinding {
  rule_id: string;
  message: string;
  severity: string;
  file_path?: string;
  line_number?: number;
  category: ScanCategory;
}

const DEMO_MODE = process.env.DEMO_MODE === "true";

export async function translateFindings(
  rawFindings: RawFinding[],
  category: ScanCategory,
): Promise<Finding[]> {
  if (DEMO_MODE) {
    return rawFindings.map((raw, i) => ({
      id: `${category}-${i}`,
      title: raw.message,
      description: raw.message,
      severity: mapSeverity(raw.severity),
      category,
      filePath: raw.file_path ?? null,
      lineNumber: raw.line_number ?? null,
      businessImpact: generateMockBusinessImpact(raw.message, category),
      recommendation: generateMockRecommendation(raw.message, category),
    }));
  }

  // In production, send to Claude Haiku for plain-English translation
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    // Fallback to basic translation
    return rawFindings.map((raw, i) => ({
      id: `${category}-${i}`,
      title: raw.message,
      description: raw.message,
      severity: mapSeverity(raw.severity),
      category,
      filePath: raw.file_path ?? null,
      lineNumber: raw.line_number ?? null,
      businessImpact: "This issue could affect your application's reliability.",
      recommendation: "Ask your developer to review and fix this issue.",
    }));
  }

  const prompt = buildTranslationPrompt(rawFindings, category);

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 2000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!response.ok) {
    // Fallback to basic translation on API error
    return rawFindings.map((raw, i) => ({
      id: `${category}-${i}`,
      title: raw.message,
      description: raw.message,
      severity: mapSeverity(raw.severity),
      category,
      filePath: raw.file_path ?? null,
      lineNumber: raw.line_number ?? null,
      businessImpact: "This issue could affect your application.",
      recommendation: "Ask your developer to investigate.",
    }));
  }

  const data = await response.json();
  const content = data.content?.[0]?.text ?? "";

  try {
    const translated = JSON.parse(content) as Array<{
      title: string;
      description: string;
      businessImpact: string;
      recommendation: string;
    }>;

    return rawFindings.map((raw, i) => ({
      id: `${category}-${i}`,
      title: translated[i]?.title ?? raw.message,
      description: translated[i]?.description ?? raw.message,
      severity: mapSeverity(raw.severity),
      category,
      filePath: raw.file_path ?? null,
      lineNumber: raw.line_number ?? null,
      businessImpact:
        translated[i]?.businessImpact ??
        "This issue could affect your application.",
      recommendation:
        translated[i]?.recommendation ?? "Ask your developer to investigate.",
    }));
  } catch {
    return rawFindings.map((raw, i) => ({
      id: `${category}-${i}`,
      title: raw.message,
      description: raw.message,
      severity: mapSeverity(raw.severity),
      category,
      filePath: raw.file_path ?? null,
      lineNumber: raw.line_number ?? null,
      businessImpact: "This issue could affect your application.",
      recommendation: "Ask your developer to investigate.",
    }));
  }
}

function mapSeverity(raw: string): Severity {
  const normalized = raw.toLowerCase();
  if (normalized === "critical" || normalized === "error") return "critical";
  if (normalized === "high" || normalized === "warning") return "high";
  if (normalized === "medium" || normalized === "info") return "medium";
  return "low";
}

function buildTranslationPrompt(
  findings: RawFinding[],
  category: ScanCategory,
): string {
  return `You are translating code analysis findings into plain English for non-technical business owners.

Category: ${category}

For each finding below, provide a JSON array with objects containing:
- "title": One-sentence plain-English summary (what's wrong)
- "description": 2-3 sentences explaining the issue for a non-developer
- "businessImpact": What could go wrong for the business (data breach? lost customers? slower development?)
- "recommendation": What to tell the developer to fix (specific, actionable)

Findings:
${findings.map((f, i) => `${i + 1}. [${f.severity}] ${f.message}${f.file_path ? ` in ${f.file_path}` : ""}`).join("\n")}

Respond ONLY with the JSON array, no other text.`;
}

function generateMockBusinessImpact(
  message: string,
  category: ScanCategory,
): string {
  const impacts: Record<ScanCategory, string> = {
    security: "This could expose your users' data to attackers.",
    dependencies:
      "Outdated packages may contain known vulnerabilities that are actively being exploited.",
    maintainability:
      "This slows down development and increases the cost of making changes.",
    "test-coverage":
      "Without tests, bugs can reach production and affect your users.",
  };
  return impacts[category];
}

function generateMockRecommendation(
  message: string,
  category: ScanCategory,
): string {
  const recs: Record<ScanCategory, string> = {
    security: "Ask your developer to fix this security issue as a priority.",
    dependencies:
      "Ask your developer to update the affected packages to their latest versions.",
    maintainability:
      "Ask your developer to refactor this code to reduce complexity.",
    "test-coverage":
      "Ask your developer to add tests for this critical flow.",
  };
  return recs[category];
}
