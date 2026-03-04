import { format, subDays, startOfWeek, endOfWeek, eachDayOfInterval, isToday, isYesterday } from "date-fns";

export function getToday(): string {
  return format(new Date(), "yyyy-MM-dd");
}

export function getDateLabel(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  if (isToday(date)) return "Today";
  if (isYesterday(date)) return "Yesterday";
  return format(date, "EEEE, MMM d");
}

export function getWeekDates(referenceDate: Date = new Date()): string[] {
  const start = startOfWeek(referenceDate, { weekStartsOn: 1 });
  const end = endOfWeek(referenceDate, { weekStartsOn: 1 });
  return eachDayOfInterval({ start, end }).map((d) => format(d, "yyyy-MM-dd"));
}

export function getPreviousDays(count: number): string[] {
  const dates: string[] = [];
  for (let i = 0; i < count; i++) {
    dates.push(format(subDays(new Date(), i), "yyyy-MM-dd"));
  }
  return dates;
}

export function getWeekLabel(dates: string[]): string {
  if (dates.length === 0) return "";
  const first = dates[0];
  const last = dates[dates.length - 1];
  if (!first || !last) return "";
  const startDate = new Date(first + "T00:00:00");
  const endDate = new Date(last + "T00:00:00");
  return `${format(startDate, "MMM d")} - ${format(endDate, "MMM d")}`;
}

export function getDayName(dateStr: string): string {
  return format(new Date(dateStr + "T00:00:00"), "EEE");
}
