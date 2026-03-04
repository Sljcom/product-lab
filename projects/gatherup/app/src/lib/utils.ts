import { format, isPast, isToday, isTomorrow } from "date-fns";

export function formatEventDate(dateStr: string): string {
  const date = new Date(dateStr);
  if (isToday(date)) return `Today at ${format(date, "h:mm a")}`;
  if (isTomorrow(date)) return `Tomorrow at ${format(date, "h:mm a")}`;
  return format(date, "EEEE, MMMM d, yyyy 'at' h:mm a");
}

export function formatShortDate(dateStr: string): string {
  return format(new Date(dateStr), "MMM d, yyyy");
}

export function isEventPast(dateStr: string): boolean {
  return isPast(new Date(dateStr));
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

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : (plural ?? `${singular}s`);
}
