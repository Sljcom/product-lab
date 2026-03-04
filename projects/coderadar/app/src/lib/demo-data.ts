import type { Finding, ScanResult, CategoryScore } from "@/types/scan";
import type { Grade } from "@/lib/utils/grades";
import { scoreToGrade } from "@/lib/utils/grades";

export const DEMO_REPO = {
  id: "demo-repo-1",
  fullName: "acme-startup/web-app",
  defaultBranch: "main",
  isPrivate: false,
  language: "TypeScript",
  lastScannedAt: "2026-02-20T14:30:00Z",
};

const securityFindings: Finding[] = [
  {
    id: "sec-1",
    title: "Your app stores passwords without encryption",
    description:
      "The login handler saves user passwords as plain text in the database. The bcrypt library is imported but never used in the registration flow.",
    severity: "critical",
    category: "security",
    filePath: "src/auth/register.ts",
    lineNumber: 42,
    businessImpact:
      "If a data breach occurs, every user's password would be exposed in plain text. Attackers could use them to access users' other accounts.",
    recommendation:
      "Ask your developer to hash passwords with bcrypt before storing them. This is a standard security practice that takes about 30 minutes to implement.",
  },
  {
    id: "sec-2",
    title: "API keys are hardcoded in the source code",
    description:
      "Stripe test keys and a SendGrid API key are written directly in the code instead of being stored in environment variables.",
    severity: "high",
    category: "security",
    filePath: "src/lib/payments.ts",
    lineNumber: 8,
    businessImpact:
      "Anyone who can see your code repository can steal your API keys. With the Stripe key, they could issue refunds or access customer payment data.",
    recommendation:
      "Ask your developer to move all API keys to environment variables (.env file) and never commit them to the code repository.",
  },
  {
    id: "sec-3",
    title: "No rate limiting on login endpoint",
    description:
      "The /api/auth/login endpoint has no protection against brute-force attacks. An attacker could try unlimited passwords.",
    severity: "medium",
    category: "security",
    filePath: "src/app/api/auth/login/route.ts",
    lineNumber: 15,
    businessImpact:
      "Without rate limiting, an attacker could guess user passwords by trying thousands of combinations automatically.",
    recommendation:
      "Ask your developer to add rate limiting (max 5 attempts per minute per IP) to the login endpoint.",
  },
];

const dependencyFindings: Finding[] = [
  {
    id: "dep-1",
    title: "3 packages have known security vulnerabilities",
    description:
      "npm audit found 3 packages with known CVEs: lodash (prototype pollution), axios (SSRF vulnerability), and jsonwebtoken (signature bypass).",
    severity: "high",
    category: "dependencies",
    filePath: "package.json",
    lineNumber: null,
    businessImpact:
      "These vulnerabilities are publicly known. Automated scanners are actively exploiting them across the internet.",
    recommendation:
      "Ask your developer to run 'npm audit fix' and update lodash to 4.17.21+, axios to 1.6.0+, and jsonwebtoken to 9.0.0+.",
  },
  {
    id: "dep-2",
    title: "12 outdated packages (4+ major versions behind)",
    description:
      "12 of your 47 dependencies are significantly outdated. React is 2 major versions behind, Next.js is 3 versions behind.",
    severity: "medium",
    category: "dependencies",
    filePath: "package.json",
    lineNumber: null,
    businessImpact:
      "Outdated packages miss security patches, performance improvements, and new features. The longer you wait, the harder and riskier the update becomes.",
    recommendation:
      "Ask your developer to update packages incrementally, starting with the most critical (React, Next.js). Suggest allocating 1 day per quarter for dependency updates.",
  },
];

const maintainabilityFindings: Finding[] = [
  {
    id: "mnt-1",
    title: "23% of code is duplicated",
    description:
      "The codebase has a 23% duplication ratio. Common patterns repeated in multiple files include API fetch wrappers (6 copies), date formatting (4 copies), and form validation (5 copies).",
    severity: "medium",
    category: "maintainability",
    filePath: null,
    lineNumber: null,
    businessImpact:
      "Duplicated code means every bug fix needs to be applied in multiple places. This slows down development and increases the chance of inconsistent behavior.",
    recommendation:
      "Ask your developer to consolidate duplicated code into shared utility functions. This is a refactoring task that improves long-term development speed.",
  },
  {
    id: "mnt-2",
    title: "2 circular import chains detected",
    description:
      "Components in src/features/billing and src/features/auth import each other in a circle. This can cause subtle bugs and makes the code harder to understand.",
    severity: "low",
    category: "maintainability",
    filePath: "src/features/billing/index.ts",
    lineNumber: 3,
    businessImpact:
      "Circular imports can cause unpredictable behavior — components loading in the wrong order, or features that sometimes work and sometimes don't.",
    recommendation:
      "Ask your developer to break the circular dependency by extracting shared types and utilities into a common module.",
  },
];

const testCoverageFindings: Finding[] = [
  {
    id: "test-1",
    title: "No tests found for authentication flows",
    description:
      "The auth/ directory contains login, registration, password reset, and OAuth flows — none have test files. These are the highest-risk parts of any application.",
    severity: "high",
    category: "test-coverage",
    filePath: "src/auth/",
    lineNumber: null,
    businessImpact:
      "Without tests on authentication, a code change could accidentally lock out users, expose private data, or break the login flow — and you wouldn't know until users complain.",
    recommendation:
      "Ask your developer to write tests for: login, registration, password reset, and session management. These are the highest priority for testing.",
  },
  {
    id: "test-2",
    title: "Payment processing has no tests",
    description:
      "The payments/ directory handles Stripe integration, subscription management, and webhook processing — all without tests.",
    severity: "high",
    category: "test-coverage",
    filePath: "src/payments/",
    lineNumber: null,
    businessImpact:
      "Untested payment code can lead to overcharging, double billing, or missed payments. These are the most expensive bugs to have.",
    recommendation:
      "Ask your developer to add tests for: creating subscriptions, processing webhooks, handling failed payments, and refund flows.",
  },
];

export const DEMO_SCAN: ScanResult = {
  id: "scan-demo-1",
  repoId: DEMO_REPO.id,
  status: "completed",
  shipConfidenceScore: 62,
  securityScore: 45,
  dependencyScore: 68,
  maintainabilityScore: 72,
  testCoverageScore: 35,
  securityGrade: scoreToGrade(45),
  dependencyGrade: scoreToGrade(68),
  maintainabilityGrade: scoreToGrade(72),
  testCoverageGrade: scoreToGrade(35),
  securityFindings,
  dependencyFindings,
  maintainabilityFindings,
  testCoverageFindings,
  summaryText:
    "Your codebase has significant security risks that need immediate attention, particularly around password storage and exposed API keys. Dependencies are moderately outdated with some known vulnerabilities. Code quality is decent but has notable duplication. Testing is the weakest area — critical flows like authentication and payments have zero test coverage.",
  scanDurationMs: 47200,
  triggeredBy: "manual",
  createdAt: "2026-02-20T14:30:00Z",
  completedAt: "2026-02-20T14:30:47Z",
};

export function getDemoCategories(): CategoryScore[] {
  return [
    {
      category: "security",
      score: DEMO_SCAN.securityScore ?? 0,
      grade: DEMO_SCAN.securityGrade ?? "F",
      findings: securityFindings,
      label: "Security",
      previousScore: 40,
    },
    {
      category: "dependencies",
      score: DEMO_SCAN.dependencyScore ?? 0,
      grade: DEMO_SCAN.dependencyGrade ?? "F",
      findings: dependencyFindings,
      label: "Dependencies",
      previousScore: 63,
    },
    {
      category: "maintainability",
      score: DEMO_SCAN.maintainabilityScore ?? 0,
      grade: DEMO_SCAN.maintainabilityGrade ?? "F",
      findings: maintainabilityFindings,
      label: "Maintainability",
      previousScore: 70,
    },
    {
      category: "test-coverage",
      score: DEMO_SCAN.testCoverageScore ?? 0,
      grade: DEMO_SCAN.testCoverageGrade ?? "F",
      findings: testCoverageFindings,
      label: "Test Coverage",
      previousScore: 30,
    },
  ];
}

export const DEMO_TREND_DATA = [
  { date: "Week 1", score: 45 },
  { date: "Week 2", score: 48 },
  { date: "Week 3", score: 52 },
  { date: "Week 4", score: 50 },
  { date: "Week 5", score: 55 },
  { date: "Week 6", score: 58 },
  { date: "Week 7", score: 60 },
  { date: "Week 8", score: 62 },
];
