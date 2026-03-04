export type Plan = "free" | "starter" | "pro" | "team";

export interface PlanDetails {
  id: Plan;
  name: string;
  price: number;
  priceLabel: string;
  features: string[];
  limits: {
    repos: number;
    scansPerMonth: number;
    historyDays: number;
    weeklyReports: boolean;
    privateRepos: boolean;
    shareableReports: boolean;
    teamMembers: number;
  };
}

export const PLANS: PlanDetails[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    priceLabel: "$0",
    features: [
      "1 public repository",
      "Monthly scans",
      "Ship Confidence Score",
      "Basic issue list",
    ],
    limits: {
      repos: 1,
      scansPerMonth: 1,
      historyDays: 0,
      weeklyReports: false,
      privateRepos: false,
      shareableReports: false,
      teamMembers: 1,
    },
  },
  {
    id: "starter",
    name: "Starter",
    price: 29,
    priceLabel: "$29/mo",
    features: [
      "Up to 3 repositories",
      "4 scans per month",
      "Private repo support",
      "Weekly email reports",
      "90-day history",
      "Plain-English explanations",
    ],
    limits: {
      repos: 3,
      scansPerMonth: 4,
      historyDays: 90,
      weeklyReports: true,
      privateRepos: true,
      shareableReports: false,
      teamMembers: 1,
    },
  },
  {
    id: "pro",
    name: "Pro",
    price: 59,
    priceLabel: "$59/mo",
    features: [
      "Up to 10 repositories",
      "10 scans per month",
      "Private repo support",
      "Weekly email reports",
      "1-year history",
      "Shareable reports",
      "Trend analytics",
      "Priority support",
    ],
    limits: {
      repos: 10,
      scansPerMonth: 10,
      historyDays: 365,
      weeklyReports: true,
      privateRepos: true,
      shareableReports: true,
      teamMembers: 1,
    },
  },
  {
    id: "team",
    name: "Team",
    price: 99,
    priceLabel: "$99/mo",
    features: [
      "Unlimited repositories",
      "Unlimited scans",
      "Private repo support",
      "Weekly email reports",
      "Unlimited history",
      "Shareable reports",
      "Trend analytics",
      "Portfolio health view",
      "Up to 10 team members",
      "Priority support",
    ],
    limits: {
      repos: -1,
      scansPerMonth: -1,
      historyDays: -1,
      weeklyReports: true,
      privateRepos: true,
      shareableReports: true,
      teamMembers: 10,
    },
  },
];
