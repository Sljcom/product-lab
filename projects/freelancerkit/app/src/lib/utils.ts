import { format, formatDistanceToNow, isAfter, parseISO } from "date-fns";
import { CURRENCIES } from "./constants";

export function formatCurrency(amount: number, currency = "USD"): string {
  const curr = CURRENCIES.find((c) => c.value === currency);
  const symbol = curr?.symbol ?? "$";
  return `${symbol}${amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatRelativeDate(dateStr: string): string {
  return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
}

export function isOverdue(dueDate: string): boolean {
  return isAfter(new Date(), parseISO(dueDate));
}

export function generateInvoiceNumber(
  prefix: string,
  nextNumber: number,
): string {
  return `${prefix}-${String(nextNumber).padStart(4, "0")}`;
}

export function calculateInvoiceTotal(
  items: Array<{ quantity: number; rate: number }>,
  taxRate: number,
  discount: number,
): { subtotal: number; tax: number; total: number } {
  const subtotal = items.reduce(
    (sum, item) => sum + item.quantity * item.rate,
    0,
  );
  const afterDiscount = subtotal - discount;
  const tax = afterDiscount * (taxRate / 100);
  const total = afterDiscount + tax;
  return { subtotal, tax, total: Math.max(0, total) };
}

export function getInitials(name: string): string {
  return name
    .split(" ")
    .map((n) => n[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

export function generatePortalUrl(
  clientId: string,
  token: string,
): string {
  return `${window.location.origin}/portal/${clientId}/${token}`;
}
