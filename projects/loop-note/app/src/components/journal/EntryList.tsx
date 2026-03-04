import type { JournalEntry } from '@/types/entry'
import { EntryCard } from './EntryCard'
import { EntryCardSkeleton } from '@/components/ui/Skeleton'
import { EmptyJournal } from '@/components/illustrations/EmptyJournal'

interface EntryListProps {
  entries: JournalEntry[]
  isLoading: boolean
  onDelete?: (id: string) => void
  onEntryClick?: (entry: JournalEntry) => void
}

export function EntryList({ entries, isLoading, onDelete, onEntryClick }: EntryListProps) {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <EntryCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (entries.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <EmptyJournal />
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-serif text-cream">Start your first entry</h3>
          <p className="text-sm text-pewter max-w-xs">
            Press the microphone button and speak for 60 seconds. Your words will appear above.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          onDelete={onDelete}
          onClick={onEntryClick}
        />
      ))}
    </div>
  )
}
