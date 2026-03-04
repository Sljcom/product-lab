export const APP_NAME = "ShipSafe";
export const APP_DESCRIPTION =
  "One-click security audit for vibe-coded apps. Plain-English vulnerability reports for non-developers.";
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const FREE_SCAN_LIMIT = 3;
export const FREE_FINDINGS_LIMIT = 5;

export const SUPPORTED_LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "html",
  "css",
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

export const BUILDER_TOOLS = [
  { value: "cursor", label: "Cursor" },
  { value: "lovable", label: "Lovable" },
  { value: "bolt", label: "Bolt" },
  { value: "replit", label: "Replit" },
  { value: "other", label: "Other" },
] as const;

export const PLAN_FEATURES = {
  free: {
    name: "Free",
    price: 0,
    scansPerMonth: 3,
    findingsLimit: 5,
    features: [
      "3 scans per month",
      "Top 5 findings per scan",
      "Plain-English reports",
      "Basic fix instructions",
    ],
  },
  builder: {
    name: "Builder",
    price: 9,
    scansPerMonth: Infinity,
    findingsLimit: Infinity,
    features: [
      "Unlimited scans",
      "Full findings report",
      "Tool-specific fix guides",
      "Scan history & trends",
      "Safe to Ship badge",
    ],
  },
  pro: {
    name: "Pro",
    price: 29,
    scansPerMonth: Infinity,
    findingsLimit: Infinity,
    features: [
      "Everything in Builder",
      "GitHub repo monitoring",
      "Team sharing",
      "API access",
      "Priority support",
    ],
  },
} as const;
