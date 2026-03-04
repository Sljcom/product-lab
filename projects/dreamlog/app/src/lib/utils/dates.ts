import { format, parseISO, startOfWeek, endOfWeek, subDays, differenceInMinutes, isToday, isYesterday } from "date-fns";

export function formatDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d, yyyy");
}

export function formatShortDate(dateStr: string): string {
  return format(parseISO(dateStr), "MMM d");
}

export function formatDayOfWeek(dateStr: string): string {
  return format(parseISO(dateStr), "EEE");
}

export function formatTime(timeStr: string): string {
  const [hours, minutes] = timeStr.split(":");
  const h = parseInt(hours ?? "0", 10);
  const m = minutes ?? "00";
  const period = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 || 12;
  return `${displayH}:${m} ${period}`;
}

export function getToday(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function getYesterday(): string {
  return format(subDays(new Date(), 1), "yyyy-MM-dd");
}

export function getWeekRange(date: Date): { start: string; end: string } {
  return {
    start: format(startOfWeek(date, { weekStartsOn: 1 }), "yyyy-MM-dd"),
    end: format(endOfWeek(date, { weekStartsOn: 1 }), "yyyy-MM-dd"),
  };
}

export function getSleepDuration(bedtime: string, wakeTime: string): number {
  const bedDate = new Date(`2000-01-01T${bedtime}`);
  let wakeDate = new Date(`2000-01-01T${wakeTime}`);
  if (wakeDate <= bedDate) {
    wakeDate = new Date(`2000-01-02T${wakeTime}`);
  }
  return differenceInMinutes(wakeDate, bedDate);
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function getRelativeDay(dateStr: string): string {
  const date = parseISO(dateStr);
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return formatDate(dateStr);
}

export function generateId(): string {
  return crypto.randomUUID();
}
