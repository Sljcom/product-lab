import { clsx } from 'clsx'
import { Eye, Type, BookOpen, Clock, AlignLeft, BarChart3 } from 'lucide-react'
import { useEditorStore } from '@/stores/useEditorStore'

function MetricCard({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx('rounded-lg border border-slate-100 bg-white p-3 dark:border-slate-700 dark:bg-slate-800', className)}>
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">{label}</p>
      {children}
    </div>
  )
}

function BigNumber({ value, unit, color }: { value: string | number; unit?: string; color?: string }) {
  return (
    <div className="flex items-baseline gap-1">
      <span className={clsx('font-mono text-2xl font-bold metric-animate', color ?? 'text-charcoal dark:text-slate-100')}>
        {value}
      </span>
      {unit && <span className="text-xs text-slate-400">{unit}</span>}
    </div>
  )
}

function MiniStat({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: string | number }) {
  return (
    <div className="flex items-center gap-2">
      <Icon size={14} className="text-slate-400 shrink-0" />
      <span className="text-xs text-slate-500 flex-1">{label}</span>
      <span className="font-mono text-xs font-semibold text-charcoal dark:text-slate-200">{value}</span>
    </div>
  )
}

function getGradeColor(grade: number): string {
  if (grade <= 8) return 'text-success'
  if (grade <= 12) return 'text-warning'
  return 'text-error'
}

function getPassiveColor(pct: number): string {
  if (pct <= 10) return 'text-success'
  if (pct <= 20) return 'text-warning'
  return 'text-error'
}

export function MetricsSidebar() {
  const analysis = useEditorStore((s) => s.analysis)
  const highlightMode = useEditorStore((s) => s.highlightMode)
  const setHighlightMode = useEditorStore((s) => s.setHighlightMode)

  if (!analysis) return null

  const { readability, passiveVoice, adverbs, wordStats } = analysis

  const highlightOptions: { value: typeof highlightMode; label: string }[] = [
    { value: 'sentences', label: 'Sentences' },
    { value: 'passive', label: 'Passive' },
    { value: 'adverbs', label: 'Adverbs' },
    { value: 'none', label: 'Off' },
  ]

  return (
    <aside className="flex flex-col gap-3 overflow-y-auto p-4">
      {/* Highlight toggle */}
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Highlights</p>
        <div className="flex gap-1">
          {highlightOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setHighlightMode(opt.value)}
              className={clsx(
                'rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
                highlightMode === opt.value
                  ? 'bg-ink-800 text-white'
                  : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-400 dark:hover:bg-slate-600',
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Readability */}
      <MetricCard label="Readability">
        <BigNumber
          value={readability.fleschKincaidGrade || '-'}
          unit="grade"
          color={wordStats.wordCount > 0 ? getGradeColor(readability.fleschKincaidGrade) : undefined}
        />
        <p className="text-xs text-slate-500 mt-0.5">{readability.gradeLabel}</p>
        <div className="mt-2 pt-2 border-t border-slate-50 dark:border-slate-700">
          <MiniStat
            icon={Eye}
            label="Reading Ease"
            value={readability.fleschReadingEase || '-'}
          />
          <p className="text-[10px] text-slate-400 mt-0.5 ml-5">{readability.readingEaseLabel}</p>
        </div>
      </MetricCard>

      {/* Passive Voice */}
      <MetricCard label="Passive Voice">
        <BigNumber
          value={wordStats.sentenceCount > 0 ? `${passiveVoice.percentage}%` : '-'}
          color={wordStats.sentenceCount > 0 ? getPassiveColor(passiveVoice.percentage) : undefined}
        />
        <p className="text-xs text-slate-500 mt-0.5">
          {passiveVoice.count} of {passiveVoice.total} sentences
        </p>
        {passiveVoice.percentage > 15 && wordStats.sentenceCount > 0 && (
          <p className="text-[10px] text-warning mt-1">Target: under 15%</p>
        )}
      </MetricCard>

      {/* Adverbs */}
      <MetricCard label="Adverbs">
        <BigNumber value={adverbs.count} />
        {adverbs.words.length > 0 && (
          <div className="mt-2 space-y-0.5">
            {adverbs.words.slice(0, 5).map(({ word, positions }) => (
              <div key={word} className="flex items-center justify-between">
                <span className="text-xs text-slate-600 truncate dark:text-slate-400">{word}</span>
                <span className="font-mono text-xs text-slate-400">{positions.length}x</span>
              </div>
            ))}
          </div>
        )}
      </MetricCard>

      {/* Writing Stats */}
      <MetricCard label="Statistics">
        <div className="space-y-1.5">
          <MiniStat icon={Type} label="Words" value={wordStats.wordCount.toLocaleString()} />
          <MiniStat icon={AlignLeft} label="Sentences" value={wordStats.sentenceCount} />
          <MiniStat icon={BookOpen} label="Paragraphs" value={wordStats.paragraphCount} />
          <MiniStat icon={BarChart3} label="Avg. Sentence" value={`${wordStats.avgSentenceLength} words`} />
          <MiniStat icon={Clock} label="Read Time" value={wordStats.readTimeMinutes > 0 ? `${wordStats.readTimeMinutes} min` : '-'} />
        </div>
      </MetricCard>

      {/* Sentence legend */}
      {highlightMode === 'sentences' && (
        <div className="rounded-lg border border-slate-100 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-2">Legend</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-easy" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Easy (1-14 words)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-moderate" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Moderate (15-25)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-hard" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Hard (26-40)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-sm bg-very-hard" />
              <span className="text-xs text-slate-600 dark:text-slate-400">Very Hard (40+)</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
