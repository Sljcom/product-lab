import { format, formatDistanceToNow } from "date-fns";
import type { ContractStatus } from "./types";

export function formatDate(date: string | Date): string {
  return format(new Date(date), "MMM d, yyyy");
}

export function formatDateTime(date: string | Date): string {
  return format(new Date(date), "MMM d, yyyy 'at' h:mm a");
}

export function formatRelative(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(amount);
}

export function generateContractNumber(count: number): string {
  return `CS-${String(count + 1).padStart(3, "0")}`;
}

export function getCurrentMonth(): string {
  return format(new Date(), "yyyy-MM");
}

export function getStatusOrder(status: ContractStatus): number {
  const order: Record<ContractStatus, number> = { draft: 0, sent: 1, viewed: 2, signed: 3, expired: 4, void: 5 };
  return order[status];
}

export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}
