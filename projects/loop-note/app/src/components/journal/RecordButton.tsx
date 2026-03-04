import { Mic, MicOff, Square } from 'lucide-react'
import { useRecordingStore } from '@/stores/useRecordingStore'

interface RecordButtonProps {
  isRecording: boolean
  isSupported: boolean
  onStart: () => void
  onStop: () => void
}

function formatDuration(secs: number): string {
  const m = Math.floor(secs / 60)
  const s = secs % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function RecordButton({ isRecording, isSupported, onStart, onStop }: RecordButtonProps) {
  const duration = useRecordingStore((s) => s.duration)

  if (!isSupported) {
    return (
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center bg-haze border-2 border-mist"
          title="Voice recording not supported in this browser"
        >
          <MicOff size={32} strokeWidth={1.5} className="text-pewter" />
        </div>
        <p className="text-sm text-pewter text-center max-w-xs">
          Voice recording requires Chrome, Edge, or Safari. You can still type your entry below.
        </p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Duration display */}
      {isRecording && (
        <div className="flex items-center gap-2 text-coral font-mono text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
          REC {formatDuration(duration)}
        </div>
      )}

      {/* Main button */}
      <button
        type="button"
        onClick={isRecording ? onStop : onStart}
        aria-label={isRecording ? 'Stop recording' : 'Start recording'}
        className={[
          'w-20 h-20 rounded-full flex items-center justify-center transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet/50 active:scale-95',
          isRecording
            ? 'bg-coral recording-pulse'
            : 'bg-violet hover:bg-violet-light shadow-elevated',
        ].join(' ')}
      >
        {isRecording ? (
          <Square size={28} fill="white" className="text-white" />
        ) : (
          <Mic size={32} strokeWidth={1.5} className="text-white" />
        )}
      </button>

      <p className="text-sm text-pewter">
        {isRecording ? 'Tap to stop' : 'Tap to start speaking'}
      </p>

      {/* Waveform visualization while recording */}
      {isRecording && (
        <div className="flex items-end gap-1 h-8" aria-hidden="true">
          {[0.3, 0.7, 1, 0.8, 0.4, 0.9, 0.6, 1, 0.5, 0.8].map((delay, i) => (
            <div
              key={i}
              className="waveform-bar w-1.5 rounded-full bg-violet"
              style={{
                height: '100%',
                animationDelay: `${delay * 0.4}s`,
                animationDuration: `${0.8 + delay * 0.4}s`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}
