import { useEntries } from '@/hooks/useEntries'
import { useMoodData } from '@/hooks/useMoodData'
import { MoodCalendar } from '@/components/ui/MoodCalendar'
import { Skeleton } from '@/components/ui/Skeleton'
import { useAuthStore } from '@/stores/useAuthStore'
import { Flame, BookOpen, TrendingUp, Lock } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

interface StatCardProps {
  label: string
  value: string | number
  icon: React.ReactNode
  color?: string
}

function StatCard({ label, value, icon, color = '#8B5CF6' }: StatCardProps) {
  return (
    <div className="bg-twilight border border-mist rounded-xl p-4 flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${color}20` }}
      >
        <span style={{ color }}>{icon}</span>
      </div>
      <div>
        <p className="text-2xl font-serif text-cream font-semibold">{value}</p>
        <p className="text-xs text-pewter">{label}</p>
      </div>
    </div>
  )
}

export function InsightsPage() {
  const { entries, isLoading } = useEntries()
  const { calendarData, stats, chartData } = useMoodData(entries)
  const { isPro } = useAuthStore()

  if (isLoading) {
    return (
      <div className="p-6 max-w-2xl mx-auto flex flex-col gap-6">
        <Skeleton height={32} width={160} />
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} height={80} />)}
        </div>
        <Skeleton height={300} />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-2xl mx-auto flex flex-col gap-8">
      <h1 className="text-3xl font-serif text-cream">Insights</h1>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Total entries"
          value={stats.totalEntries}
          icon={<BookOpen size={18} strokeWidth={1.5} />}
        />
        <StatCard
          label="Day streak"
          value={stats.streakCount}
          icon={<Flame size={18} strokeWidth={1.5} />}
          color="#F87171"
        />
        <StatCard
          label="Avg mood (7 days)"
          value={stats.weeklyAverage !== null ? `${stats.weeklyAverage}/5` : '—'}
          icon={<TrendingUp size={18} strokeWidth={1.5} />}
          color="#10B981"
        />
        <StatCard
          label="All-time avg mood"
          value={stats.averageMood !== null ? `${stats.averageMood}/5` : '—'}
          icon={<TrendingUp size={18} strokeWidth={1.5} />}
          color="#0891B2"
        />
      </div>

      {/* Mood calendar */}
      <div className="flex flex-col gap-4">
        <h2 className="text-lg font-serif text-cream">30-Day Mood Map</h2>
        <div className="bg-twilight border border-mist rounded-xl p-5">
          <MoodCalendar data={calendarData} />
          {/* Legend */}
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            <span className="text-xs text-pewter">Mood:</span>
            {([1, 2, 3, 4, 5] as const).map((m) => (
              <div key={m} className="flex items-center gap-1">
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ backgroundColor: { 1: '#4B5563', 2: '#B45309', 3: '#6B7280', 4: '#0891B2', 5: '#10B981' }[m] }}
                />
                <span className="text-xs text-pewter">{m}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mood chart — Pro feature */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-serif text-cream">Mood Over Time</h2>
          {!isPro && (
            <span className="text-xs text-lavender flex items-center gap-1">
              <Lock size={12} strokeWidth={1.5} />
              Pro
            </span>
          )}
        </div>

        {isPro ? (
          <div className="bg-twilight border border-mist rounded-xl p-5">
            {chartData.length < 2 ? (
              <p className="text-sm text-pewter text-center py-8">
                Record more entries with mood ratings to see your trend.
              </p>
            ) : (
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#383A58" />
                  <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#9CA3AF' }} tickLine={false} />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 10, fill: '#9CA3AF' }} tickLine={false} />
                  <Tooltip
                    contentStyle={{ background: '#222338', border: '1px solid #383A58', borderRadius: 8 }}
                    labelStyle={{ color: '#9CA3AF', fontSize: 11 }}
                    itemStyle={{ color: '#F5F0E8' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="mood"
                    stroke="#8B5CF6"
                    strokeWidth={2}
                    dot={{ fill: '#8B5CF6', r: 3 }}
                    activeDot={{ r: 5, fill: '#C4B5FD' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        ) : (
          <div className="bg-twilight border border-mist rounded-xl p-8 flex flex-col items-center gap-3 text-center">
            <div className="w-12 h-12 rounded-full bg-violet/10 flex items-center justify-center">
              <Lock size={20} strokeWidth={1.5} className="text-lavender" />
            </div>
            <p className="text-sm text-cream font-medium">Pro feature</p>
            <p className="text-xs text-pewter max-w-xs">
              See your mood trends over 30, 90, or 365 days with a beautiful line chart.
            </p>
            <Link
              to="/upgrade"
              className="text-xs text-lavender hover:text-cream transition-colors underline underline-offset-2"
            >
              Upgrade to Pro — $3.99/mo
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
