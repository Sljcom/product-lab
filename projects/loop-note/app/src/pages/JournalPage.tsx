import { useState } from 'react'
import { Type, Mic } from 'lucide-react'
import { RecordButton } from '@/components/journal/RecordButton'
import { TranscriptArea } from '@/components/journal/TranscriptArea'
import { EntryList } from '@/components/journal/EntryList'
import { EntryDetail } from '@/components/journal/EntryDetail'
import { MoodPicker } from '@/components/ui/MoodPicker'
import { Button } from '@/components/ui/Button'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { useEntries } from '@/hooks/useEntries'
import { useRecordingStore } from '@/stores/useRecordingStore'
import { toastEmitter } from '@/components/ui/Toast'
import type { JournalEntry } from '@/types/entry'

export function JournalPage() {
  const [mood, setMood] = useState<number | null>(null)
  const [isTextMode, setIsTextMode] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)

  const { isRecording, startRecording, stopRecording, resetRecording, isSupported } =
    useSpeechRecognition()

  const { entries, isLoading, createEntry, deleteEntry } = useEntries()
  const { transcript: storeTranscript } = useRecordingStore()

  const hasContent = storeTranscript.trim().length > 5

  async function handleSave() {
    const content = storeTranscript.trim()
    if (!content) return

    setIsSaving(true)
    try {
      await createEntry({
        content,
        mood_rating: mood as 1 | 2 | 3 | 4 | 5 | null,
        entry_type: isTextMode ? 'text' : 'voice',
        word_count: content.split(/\s+/).filter(Boolean).length,
      })
      resetRecording()
      setMood(null)
      toastEmitter.show('Entry saved')
    } catch {
      toastEmitter.show('Failed to save entry', 'error')
    } finally {
      setIsSaving(false)
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteEntry(id)
      toastEmitter.show('Entry deleted')
    } catch {
      toastEmitter.show('Failed to delete entry', 'error')
    }
  }

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-screen">
      {/* Left/top panel — recording area */}
      <div className="lg:w-96 lg:min-h-screen lg:border-r border-mist flex flex-col p-6 gap-6 border-b lg:border-b-0">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-serif text-cream">New Entry</h1>
          {/* Toggle voice / text */}
          <button
            type="button"
            onClick={() => {
              setIsTextMode(!isTextMode)
              resetRecording()
            }}
            className="flex items-center gap-1.5 text-xs text-pewter hover:text-cream transition-colors px-3 py-1.5 rounded-lg bg-haze border border-mist"
          >
            {isTextMode ? (
              <>
                <Mic size={13} strokeWidth={1.5} />
                Switch to voice
              </>
            ) : (
              <>
                <Type size={13} strokeWidth={1.5} />
                Type instead
              </>
            )}
          </button>
        </div>

        {/* Voice recording button (or nothing in text mode) */}
        {!isTextMode && (
          <div className="flex flex-col items-center py-4">
            <RecordButton
              isRecording={isRecording}
              isSupported={isSupported}
              onStart={startRecording}
              onStop={stopRecording}
            />
          </div>
        )}

        {/* Transcript / text area */}
        <TranscriptArea isRecording={isRecording} isTextMode={isTextMode} />

        {/* Mood picker (shown when there's content and not actively recording) */}
        {hasContent && !isRecording && (
          <div className="bg-haze rounded-xl p-4">
            <MoodPicker value={mood} onChange={setMood} />
          </div>
        )}

        {/* Save / discard */}
        {hasContent && !isRecording && (
          <div className="flex gap-3">
            <Button variant="ghost" size="sm" onClick={resetRecording} className="flex-1">
              Discard
            </Button>
            <Button variant="primary" size="sm" onClick={() => void handleSave()} isLoading={isSaving} className="flex-1">
              Save Entry
            </Button>
          </div>
        )}
      </div>

      {/* Right/bottom panel — entry list */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-sm font-medium text-pewter mb-4 uppercase tracking-wider">
            Past Entries ({entries.length})
          </h2>
          <EntryList
            entries={entries}
            isLoading={isLoading}
            onDelete={handleDelete}
            onEntryClick={setSelectedEntry}
          />
        </div>
      </div>

      {/* Entry detail modal */}
      {selectedEntry && (
        <EntryDetail entry={selectedEntry} onClose={() => setSelectedEntry(null)} />
      )}
    </div>
  )
}
