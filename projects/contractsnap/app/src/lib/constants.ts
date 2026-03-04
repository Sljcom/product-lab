export const APP_NAME = "ContractSnap";
export const FREE_CONTRACT_LIMIT = 3;
export const DEFAULT_EXPIRY_DAYS = 14;
export const DEFAULT_CURRENCY = "USD";
export const CONTRACTS_PER_PAGE = 20;

export const CONTRACT_STATUS_CONFIG = {
  draft: { label: "Draft", color: "slate" as const },
  sent: { label: "Sent", color: "blue" as const },
  viewed: { label: "Viewed", color: "violet" as const },
  signed: { label: "Signed", color: "emerald" as const },
  expired: { label: "Expired", color: "amber" as const },
  void: { label: "Void", color: "rose" as const },
} as const;

export const PLAN_CONFIG = {
  free: { label: "Free", contractLimit: 3, price: 0 },
  pro: { label: "Pro", contractLimit: Infinity, price: 4.99 },
  lifetime: { label: "Lifetime", contractLimit: Infinity, price: 99 },
} as const;

export const TEMPLATE_CONFIG = {
  nda: { name: "Non-Disclosure Agreement", description: "Protect confidential information", icon: "ShieldCheck" },
  service: { name: "Freelance Service Agreement", description: "Define scope, deliverables, and payment", icon: "FileText" },
  sow: { name: "Scope of Work", description: "Detail project milestones and timeline", icon: "ListChecks" },
  consulting: { name: "Consulting Agreement", description: "Set retainer or project terms", icon: "Briefcase" },
  general: { name: "General Service Contract", description: "Simple agreement for any service", icon: "FileSignature" },
} as const;
