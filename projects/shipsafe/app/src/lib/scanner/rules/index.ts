import type { Finding } from "@/types/scan";
import { exposedKeysRules } from "./exposed-keys";
import { injectionRules } from "./injection";
import { authIssuesRules } from "./auth-issues";
import { dataExposureRules } from "./data-exposure";
import { securityHeadersRules } from "./security-headers";

export interface ScanRule {
  id: string;
  name: string;
  severity: "critical" | "warning" | "info";
  check: (code: string, filename: string) => Finding[];
}

export const ALL_RULES: ScanRule[] = [
  ...exposedKeysRules,
  ...injectionRules,
  ...authIssuesRules,
  ...dataExposureRules,
  ...securityHeadersRules,
];

export function getRuleById(id: string): ScanRule | undefined {
  return ALL_RULES.find((rule) => rule.id === id);
}
