import type { FileInput, ScanResult, Finding } from "@/types/scan";
import { ALL_RULES } from "./rules";
import { calculateGrade } from "./grader";
import { generateId } from "@/lib/utils";

export function runScan(files: FileInput[]): ScanResult {
  const allFindings: Finding[] = [];

  for (const file of files) {
    for (const rule of ALL_RULES) {
      const findings = rule.check(file.content, file.name);
      allFindings.push(...findings);
    }
  }

  // Deduplicate by ruleId + fileName + lineNumber
  const seen = new Set<string>();
  const uniqueFindings = allFindings.filter((f) => {
    const key = `${f.ruleId}:${f.fileName}:${f.lineNumber}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  // Sort by severity: critical first, then warning, then info
  const severityOrder = { critical: 0, warning: 1, info: 2 };
  uniqueFindings.sort(
    (a, b) => severityOrder[a.severity] - severityOrder[b.severity]
  );

  const { grade, score } = calculateGrade(uniqueFindings);
  const criticalCount = uniqueFindings.filter(
    (f) => f.severity === "critical"
  ).length;
  const warningCount = uniqueFindings.filter(
    (f) => f.severity === "warning"
  ).length;
  const safeCount = uniqueFindings.filter(
    (f) => f.severity === "info"
  ).length;

  // Add "passed" checks for categories with no findings
  const passedChecks = generatePassedChecks(files, uniqueFindings);
  uniqueFindings.push(...passedChecks);

  return {
    id: generateId(),
    grade,
    score,
    criticalCount,
    warningCount,
    safeCount: safeCount + passedChecks.length,
    findings: uniqueFindings,
    sourceType: "paste",
    fileCount: files.length,
    createdAt: new Date().toISOString(),
  };
}

function generatePassedChecks(
  files: FileInput[],
  findings: Finding[]
): Finding[] {
  const passed: Finding[] = [];
  const foundRuleCategories = new Set(
    findings.map((f) => f.ruleId.split("-").slice(0, -1).join("-"))
  );

  const passedChecks = [
    {
      category: "exposed-key",
      title: "No exposed API keys found",
      description:
        "Your code doesn't contain any hardcoded API keys, secrets, or credentials visible to the browser.",
    },
    {
      category: "sql-injection",
      title: "No SQL injection patterns detected",
      description:
        "Your database queries appear to use safe parameterized patterns instead of string concatenation.",
    },
    {
      category: "xss",
      title: "No XSS vulnerabilities detected",
      description:
        "Your code doesn't use dangerous patterns like eval() or unsanitized dangerouslySetInnerHTML.",
    },
    {
      category: "console-sensitive",
      title: "No sensitive data in console logs",
      description:
        "Your console.log statements don't appear to leak passwords, tokens, or other sensitive information.",
    },
    {
      category: "http-not-https",
      title: "All external URLs use HTTPS",
      description:
        "Your code uses secure HTTPS connections for all external service URLs.",
    },
  ];

  for (const check of passedChecks) {
    if (!foundRuleCategories.has(check.category)) {
      passed.push({
        id: generateId(),
        ruleId: `${check.category}-pass`,
        severity: "info",
        title: check.title,
        description: check.description,
        impact: "",
        fixInstructions: "",
        fixCode: "",
        fileName: files[0]?.name ?? "unknown",
        lineNumber: null,
      });
    }
  }

  return passed;
}
