import Badge from "./Badge";
import type { DocumentStatus } from "@/types/document";
import type { InvoiceStatus } from "@/types/invoice";
import type { ProjectStatus } from "@/types/project";
import {
  DOCUMENT_STATUS_LABELS,
  INVOICE_STATUS_LABELS,
  PROJECT_STATUS_LABELS,
} from "@/lib/constants";

type StatusType = DocumentStatus | InvoiceStatus | ProjectStatus;

interface StatusBadgeProps {
  status: StatusType;
  type: "document" | "invoice" | "project";
}

const STATUS_VARIANTS: Record<
  string,
  "gray" | "blue" | "green" | "yellow" | "red" | "purple"
> = {
  draft: "gray",
  sent: "blue",
  viewed: "purple",
  accepted: "green",
  rejected: "red",
  signed: "green",
  overdue: "red",
  partial: "yellow",
  paid: "green",
  active: "blue",
  completed: "green",
  on_hold: "yellow",
  cancelled: "red",
};

function StatusBadge({ status, type }: StatusBadgeProps) {
  const variant = STATUS_VARIANTS[status] ?? "gray";

  let label: string;
  if (type === "document") {
    label = DOCUMENT_STATUS_LABELS[status as DocumentStatus] ?? status;
  } else if (type === "invoice") {
    label = INVOICE_STATUS_LABELS[status as InvoiceStatus] ?? status;
  } else {
    label = PROJECT_STATUS_LABELS[status as ProjectStatus] ?? status;
  }

  return <Badge variant={variant}>{label}</Badge>;
}

export default StatusBadge;
