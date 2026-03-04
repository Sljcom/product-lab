import { X, Mic, Type, Calendar } from 'lucide-react'
import type { JournalEntry } from '@/types/entry'
import { MOOD_COLORS, MOOD_LABELS } from '@/types/entry'

interface EntryDetailProps {
  entry: JournalEntry
  onClose: () => void
}

function formatFullDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function EntryDetail({ entry, onClose }: EntryDetailProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Journal entry"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-dusk/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative bg-twilight border border-mist rounded-t-2xl sm:rounded-2xl w-full max-w-lg max-h-[90vh] flex flex-col shadow-elevated">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-mist">
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2 text-xs text-pewter">
              {entry.entry_type === 'voice' ? (
                <Mic size={12} strokeWidth={1.5} />
              ) : (
                <Type size={12} strokeWidth={1.5} />
              )}
              <span>{entry.entry_type === 'voice' ? 'Voice entry' : 'Written entry'}</span>
              <span>·</span>
              <span>{entry.word_count} words</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-pewter">
              <Calendar size={12} strokeWidth={1.5} />
              {formatFullDate(entry.created_at)}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {entry.mood_rating && (
              <div className="flex items-center gap-1.5">
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: MOOD_COLORS[entry.mood_rating],
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 600,
                    color: '#F5F0E8',
                  }}
                >
                  {entry.mood_rating}
                </div>
                <span className="text-xs text-pewter">{MOOD_LABELS[entry.mood_rating]}</span>
              </div>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="text-pewter hover:text-cream transition-colors"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 flex-1">
          <p className="text-cream text-sm leading-relaxed whitespace-pre-wrap">
            {entry.content}
          </p>
        </div>
      </div>
    </div>
  )
}
