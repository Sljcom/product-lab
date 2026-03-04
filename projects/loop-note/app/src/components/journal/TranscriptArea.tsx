import { useRecordingStore } from '@/stores/useRecordingStore'

interface TranscriptAreaProps {
  isRecording: boolean
  onTextChange?: (text: string) => void
  isTextMode?: boolean
}

export function TranscriptArea({ isRecording, isTextMode = false }: TranscriptAreaProps) {
  const { transcript, interimTranscript, setTranscript } = useRecordingStore()

  if (isTextMode) {
    return (
      <textarea
        value={transcript}
        onChange={(e) => setTranscript(e.target.value)}
        placeholder="Write your thoughts here..."
        rows={6}
        className="w-full bg-haze border border-mist rounded-xl px-4 py-3 text-cream text-sm placeholder:text-pewter resize-none focus:outline-none focus:ring-2 focus:ring-violet transition-colors leading-relaxed"
        aria-label="Journal entry text"
      />
    )
  }

  const hasContent = transcript.length > 0 || interimTranscript.length > 0

  return (
    <div
      className="min-h-32 bg-haze border border-mist rounded-xl px-4 py-3 text-sm leading-relaxed"
      aria-live="polite"
      aria-label="Voice transcript"
    >
      {!hasContent && !isRecording && (
        <p className="text-pewter italic">Your words will appear here as you speak...</p>
      )}
      {!hasContent && isRecording && (
        <p className="text-pewter">Listening...</p>
      )}
      {hasContent && (
        <p className="text-cream">
          {transcript}
          {interimTranscript && (
            <span className="text-pewter italic"> {interimTranscript}</span>
          )}
        </p>
      )}
    </div>
  )
}
