import { format, formatDistanceToNow, addMonths, differenceInDays } from 'date-fns';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value / 100);
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatRelativeDate(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function getDebtFreeDate(monthsFromNow: number): string {
  return format(addMonths(new Date(), monthsFromNow), 'MMMM yyyy');
}

export function getDaysUntil(dateStr: string): number {
  return differenceInDays(new Date(dateStr), new Date());
}

/** Alias for getDaysUntil that also accepts Date objects */
export function daysUntil(date: string | Date): number {
  const target = typeof date === 'string' ? new Date(date) : date;
  return differenceInDays(target, new Date());
}

export function formatMonths(months: number): string {
  if (months <= 0) return '0 months';
  const years = Math.floor(months / 12);
  const remaining = months % 12;
  if (years === 0) return `${remaining} mo`;
  if (remaining === 0) return `${years} yr`;
  return `${years} yr ${remaining} mo`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function generateId(): string {
  return crypto.randomUUID();
}
