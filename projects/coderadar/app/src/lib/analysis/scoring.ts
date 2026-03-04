import type { Grade } from "@/lib/utils/grades";
import { scoreToGrade } from "@/lib/utils/grades";

interface SecurityMetrics {
  criticalCount: number;
  highCount: number;
  mediumCount: number;
  lowCount: number;
  npmAuditCritical: number;
  npmAuditHigh: number;
}

interface DependencyMetrics {
  totalPackages: number;
  outdatedCount: number;
  majorOutdatedCount: number;
  cveCount: number;
  deprecatedCount: number;
}

interface MaintainabilityMetrics {
  duplicationRatio: number;
  circularDependencies: number;
  averageFileSize: number;
  deepNestingCount: number;
}

interface TestCoverageMetrics {
  testFileCount: number;
  sourceFileCount: number;
  hasAuthTests: boolean;
  hasPaymentTests: boolean;
  hasApiTests: boolean;
}

export function calculateSecurityScore(metrics: SecurityMetrics): number {
  let score = 100;
  score -= metrics.criticalCount * 20;
  score -= metrics.highCount * 10;
  score -= metrics.mediumCount * 5;
  score -= metrics.lowCount * 2;
  score -= metrics.npmAuditCritical * 15;
  score -= metrics.npmAuditHigh * 8;
  return Math.max(0, Math.min(100, score));
}

export function calculateDependencyScore(metrics: DependencyMetrics): number {
  if (metrics.totalPackages === 0) return 100;
  let score = 100;
  const outdatedRatio = metrics.outdatedCount / metrics.totalPackages;
  score -= outdatedRatio * 40;
  score -= metrics.majorOutdatedCount * 5;
  score -= metrics.cveCount * 10;
  score -= metrics.deprecatedCount * 8;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function calculateMaintainabilityScore(
  metrics: MaintainabilityMetrics,
): number {
  let score = 100;
  if (metrics.duplicationRatio > 0.05) {
    score -= (metrics.duplicationRatio - 0.05) * 200;
  }
  score -= metrics.circularDependencies * 10;
  if (metrics.averageFileSize > 300) {
    score -= ((metrics.averageFileSize - 300) / 100) * 5;
  }
  score -= metrics.deepNestingCount * 3;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function calculateTestCoverageScore(
  metrics: TestCoverageMetrics,
): number {
  if (metrics.sourceFileCount === 0) return 100;
  let score = 0;
  const testRatio = metrics.testFileCount / metrics.sourceFileCount;
  score += Math.min(60, testRatio * 100);
  if (metrics.hasAuthTests) score += 15;
  if (metrics.hasPaymentTests) score += 15;
  if (metrics.hasApiTests) score += 10;
  return Math.max(0, Math.min(100, Math.round(score)));
}

export function calculateShipConfidenceScore(
  security: number,
  dependencies: number,
  maintainability: number,
  testCoverage: number,
): number {
  const weighted =
    security * 0.35 +
    dependencies * 0.25 +
    maintainability * 0.25 +
    testCoverage * 0.15;
  return Math.round(weighted);
}

export interface ScoreResult {
  shipConfidenceScore: number;
  securityScore: number;
  dependencyScore: number;
  maintainabilityScore: number;
  testCoverageScore: number;
  securityGrade: Grade;
  dependencyGrade: Grade;
  maintainabilityGrade: Grade;
  testCoverageGrade: Grade;
}

export function calculateAllScores(
  security: SecurityMetrics,
  dependencies: DependencyMetrics,
  maintainability: MaintainabilityMetrics,
  testCoverage: TestCoverageMetrics,
): ScoreResult {
  const securityScore = calculateSecurityScore(security);
  const dependencyScore = calculateDependencyScore(dependencies);
  const maintainabilityScore = calculateMaintainabilityScore(maintainability);
  const testCoverageScore = calculateTestCoverageScore(testCoverage);
  const shipConfidenceScore = calculateShipConfidenceScore(
    securityScore,
    dependencyScore,
    maintainabilityScore,
    testCoverageScore,
  );

  return {
    shipConfidenceScore,
    securityScore,
    dependencyScore,
    maintainabilityScore,
    testCoverageScore,
    securityGrade: scoreToGrade(securityScore),
    dependencyGrade: scoreToGrade(dependencyScore),
    maintainabilityGrade: scoreToGrade(maintainabilityScore),
    testCoverageGrade: scoreToGrade(testCoverageScore),
  };
}
