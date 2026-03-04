import type { DayMood } from '@/hooks/useMoodData'
import { MOOD_COLORS } from '@/types/entry'

interface MoodCalendarProps {
  data: DayMood[]
}

const DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

export function MoodCalendar({ data }: MoodCalendarProps) {
  const months = groupByMonth(data)

  return (
    <div className="flex flex-col gap-6">
      {months.map((month) => (
        <div key={month.label} className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-pewter">{month.label}</h3>
          <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {DAYS.map((d) => (
              <div key={d} className="text-center text-xs text-pewter pb-1 font-medium">{d}</div>
            ))}
            {/* Offset cells before month starts */}
            {Array.from({ length: month.startOffset }).map((_, i) => (
              <div key={`offset-${i}`} />
            ))}
            {/* Day cells */}
            {month.days.map((day) => (
              <DayCell key={day.date} day={day} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function DayCell({ day }: { day: DayMood }) {
  const dayNum = parseInt(day.date.split('-')[2] ?? '0', 10)
  const isToday = day.date === new Date().toISOString().split('T')[0]

  const bgColor = day.mood
    ? MOOD_COLORS[day.mood]
    : day.entryCount > 0
    ? '#383A58'
    : 'transparent'

  return (
    <div
      title={day.mood ? `Mood ${day.mood}/5` : day.entryCount > 0 ? 'Entry recorded' : ''}
      style={{
        backgroundColor: bgColor,
        border: isToday ? '2px solid #8B5CF6' : day.entryCount === 0 ? '1px solid #383A58' : 'none',
        borderRadius: 6,
        aspectRatio: '1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 11,
        color: day.mood || day.entryCount > 0 ? '#F5F0E8' : '#383A58',
        opacity: day.mood || day.entryCount > 0 ? 1 : 0.5,
        transition: 'opacity 150ms',
        cursor: 'default',
      }}
    >
      {dayNum}
    </div>
  )
}

interface MonthGroup {
  label: string
  startOffset: number
  days: DayMood[]
}

function groupByMonth(data: DayMood[]): MonthGroup[] {
  const months = new Map<string, DayMood[]>()

  for (const day of data) {
    const [year, month] = day.date.split('-') as [string, string, string]
    const key = `${year}-${month}`
    const existing = months.get(key) ?? []
    existing.push(day)
    months.set(key, existing)
  }

  return Array.from(months.entries()).map(([key, days]) => {
    const [year, month] = key.split('-').map(Number) as [number, number]
    const firstDay = new Date(year, month - 1, 1)
    // Monday-first offset
    const offset = (firstDay.getDay() + 6) % 7

    const date = new Date(year, month - 1, 1)
    const label = date.toLocaleString('default', { month: 'long', year: 'numeric' })

    return { label, startOffset: offset, days }
  })
}
