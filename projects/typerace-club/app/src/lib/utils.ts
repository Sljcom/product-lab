export function formatWpm(wpm: number): string {
  return wpm.toLocaleString()
}

export function formatAccuracy(accuracy: number): string {
  return `${accuracy.toFixed(1)}%`
}

export function formatDuration(ms: number): string {
  const seconds = Math.floor(ms / 1000)
  if (seconds < 60) return `${seconds}s`
  const minutes = Math.floor(seconds / 60)
  const remaining = seconds % 60
  return `${minutes}m ${remaining}s`
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function todayUTC(): string {
  return new Date().toISOString().split('T')[0] as string
}

export function calculateWpm(correctChars: number, elapsedMs: number): number {
  if (elapsedMs === 0) return 0
  const minutes = elapsedMs / 1000 / 60
  const words = correctChars / 5
  return Math.round(words / minutes)
}

export function ordinalSuffix(n: number): string {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  const suffix = s[(v - 20) % 10] ?? s[v] ?? s[0] ?? 'th'
  return `${n}${suffix}`
}

export function generateInviteCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase()
}

export function clampProgress(chars: number, total: number): number {
  return Math.min(100, Math.round((chars / total) * 100))
}
