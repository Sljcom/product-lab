import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}

export function formatDateInput(date: string | Date): string {
  const d = new Date(date);
  return d.toISOString().split("T")[0] ?? "";
}

export function generateInvoiceNumber(count: number): string {
  return `INV-${String(count).padStart(3, "0")}`;
}

export function getStatusColor(status: string): { bg: string; text: string; dot: string } {
  switch (status) {
    case "paid":
      return { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500" };
    case "sent":
      return { bg: "bg-sky-50", text: "text-sky-700", dot: "bg-sky-500" };
    case "overdue":
      return { bg: "bg-amber-50", text: "text-amber-700", dot: "bg-amber-500" };
    case "void":
      return { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-500" };
    case "draft":
    default:
      return { bg: "bg-gray-100", text: "text-gray-600", dot: "bg-gray-400" };
  }
}

export function getStatusColorString(status: string): string {
  const c = getStatusColor(status);
  return `${c.bg} ${c.text}`;
}

export function isOverdue(dueDate: string, status: string): boolean {
  if (status === "paid" || status === "void" || status === "draft") return false;
  return new Date(dueDate) < new Date();
}

export function getCurrentMonth(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
