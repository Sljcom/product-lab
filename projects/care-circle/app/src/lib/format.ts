import { format, formatDistanceToNow, isToday, isYesterday, isTomorrow } from 'date-fns'

export function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr)
  return formatDistanceToNow(date, { addSuffix: true })
}

export function formatFeedDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isToday(date)) return format(date, "'Today at' h:mm a")
  if (isYesterday(date)) return format(date, "'Yesterday at' h:mm a")
  return format(date, "MMM d 'at' h:mm a")
}

export function formatAppointmentDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (isToday(date)) return format(date, "'Today at' h:mm a")
  if (isTomorrow(date)) return format(date, "'Tomorrow at' h:mm a")
  if (isYesterday(date)) return format(date, "'Yesterday at' h:mm a")
  return format(date, "EEE, MMM d 'at' h:mm a")
}

export function formatShortDate(dateStr: string): string {
  return format(new Date(dateStr), 'MMM d')
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}
