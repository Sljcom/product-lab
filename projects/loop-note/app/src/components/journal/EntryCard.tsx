import { Mic, Type, Trash2 } from 'lucide-react'
import type { JournalEntry } from '@/types/entry'
import { MOOD_COLORS, MOOD_LABELS } from '@/types/entry'
import { useState } from 'react'

interface EntryCardProps {
  entry: JournalEntry
  onDelete?: (id: string) => void
  onClick?: (entry: JournalEntry) => void
}

function formatDate(isoString: string): string {
  const d = new Date(isoString)
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function getExcerpt(content: string, maxLen = 120): string {
  if (content.length <= maxLen) return content
  return content.slice(0, maxLen).trimEnd() + '…'
}

export function EntryCard({ entry, onDelete, onClick }: EntryCardProps) {
  const [confirmDelete, setConfirmDelete] = useState(false)

  function handleDeleteClick(e: React.MouseEvent) {
    e.stopPropagation()
    if (confirmDelete) {
      onDelete?.(entry.id)
    } else {
      setConfirmDelete(true)
      setTimeout(() => setConfirmDelete(false), 3000)
    }
  }

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={() => onClick?.(entry)}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.(entry)}
      className={[
        'bg-twilight border border-mist rounded-xl p-4 flex flex-col gap-3 transition-colors',
        onClick ? 'hover:border-violet cursor-pointer' : '',
      ].join(' ')}
    >
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-pewter flex-1 min-w-0">
          {entry.entry_type === 'voice' ? (
            <Mic size={12} strokeWidth={1.5} className="shrink-0" />
          ) : (
            <Type size={12} strokeWidth={1.5} className="shrink-0" />
          )}
          <span className="truncate">{formatDate(entry.created_at)}</span>
          <span>·</span>
          <span>{entry.word_count}w</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {entry.mood_rating && (
            <div
              title={`Mood: ${MOOD_LABELS[entry.mood_rating]}`}
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                backgroundColor: MOOD_COLORS[entry.mood_rating],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 10,
                fontWeight: 600,
                color: '#F5F0E8',
              }}
            >
              {entry.mood_rating}
            </div>
          )}

          {onDelete && (
            <button
              type="button"
              onClick={handleDeleteClick}
              aria-label={confirmDelete ? 'Confirm delete' : 'Delete entry'}
              className={[
                'p-1 rounded transition-colors text-xs',
                confirmDelete
                  ? 'text-coral hover:text-white hover:bg-coral'
                  : 'text-pewter hover:text-coral',
              ].join(' ')}
            >
              <Trash2 size={14} strokeWidth={1.5} />
            </button>
          )}
        </div>
      </div>

      {/* Excerpt */}
      <p className="text-sm text-cream leading-relaxed">
        {getExcerpt(entry.content)}
      </p>
    </div>
  )
}
