import type { DocumentStatus } from "@/types/document";
import type { InvoiceStatus } from "@/types/invoice";
import type { ProjectStatus, TaskPriority } from "@/types/project";

export const APP_NAME = "FreelancerKit";

export const DOCUMENT_STATUS_LABELS: Record<DocumentStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  viewed: "Viewed",
  accepted: "Accepted",
  rejected: "Rejected",
  signed: "Signed",
};

export const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  draft: "Draft",
  sent: "Sent",
  viewed: "Viewed",
  overdue: "Overdue",
  partial: "Partially Paid",
  paid: "Paid",
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  active: "Active",
  completed: "Completed",
  on_hold: "On Hold",
  cancelled: "Cancelled",
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const DEFAULT_COLUMNS = ["To Do", "In Progress", "Review", "Done"];

export const PAYMENT_TERMS = [
  { value: 15, label: "Net 15" },
  { value: 30, label: "Net 30" },
  { value: 45, label: "Net 45" },
  { value: 60, label: "Net 60" },
];

export const CURRENCIES = [
  { value: "USD", label: "USD ($)", symbol: "$" },
  { value: "EUR", label: "EUR (\u20ac)", symbol: "\u20ac" },
  { value: "GBP", label: "GBP (\u00a3)", symbol: "\u00a3" },
  { value: "CAD", label: "CAD (C$)", symbol: "C$" },
  { value: "AUD", label: "AUD (A$)", symbol: "A$" },
  { value: "NOK", label: "NOK (kr)", symbol: "kr" },
  { value: "SEK", label: "SEK (kr)", symbol: "kr" },
];

export const FREELANCER_TYPES = [
  "Web Development",
  "Design",
  "Photography",
  "Writing",
  "Consulting",
  "Other",
] as const;
