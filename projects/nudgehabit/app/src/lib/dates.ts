import { format, parseISO, startOfDay, subDays, eachDayOfInterval, isToday, differenceInDays, getDay } from "date-fns";

export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "yyyy-MM-dd");
}

export function formatDisplay(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "MMM d, yyyy");
}

export function formatDayOfWeek(date: Date | string): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  return format(d, "EEE");
}

export function today(): string {
  return formatDate(new Date());
}

export function todayDate(): Date {
  return startOfDay(new Date());
}

export function getLast30Days(): string[] {
  const end = startOfDay(new Date());
  const start = subDays(end, 29);
  return eachDayOfInterval({ start, end }).map(formatDate);
}

export function getDaysInRange(startDate: Date, endDate: Date): string[] {
  return eachDayOfInterval({ start: startDate, end: endDate }).map(formatDate);
}

export function isDateToday(date: string): boolean {
  return isToday(parseISO(date));
}

export function daysAgo(date: string): number {
  return differenceInDays(startOfDay(new Date()), parseISO(date));
}

export function getDayOfWeek(date: string): number {
  return parseISO(date).getDay();
}

export function getWeekNumber(date: string): number {
  const d = parseISO(date);
  const start = new Date(d.getFullYear(), 0, 1);
  const diff = d.getTime() - start.getTime();
  const oneWeek = 7 * 24 * 60 * 60 * 1000;
  return Math.ceil(diff / oneWeek);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function nDaysAgo(n: number): Date {
  return subDays(startOfDay(new Date()), n);
}

export function dateRange(start: Date, end: Date): Date[] {
  return eachDayOfInterval({ start, end });
}

/** Convert a Date to a YYYY-MM-DD string key */
export function toDateKey(date: Date): string {
  return formatDate(date);
}

export { subDays, getDay };
