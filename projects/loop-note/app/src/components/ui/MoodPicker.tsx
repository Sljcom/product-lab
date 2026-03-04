import { MOOD_COLORS, MOOD_LABELS } from '@/types/entry'

interface MoodPickerProps {
  value: number | null
  onChange: (mood: number) => void
  size?: 'sm' | 'md'
}

export function MoodPicker({ value, onChange, size = 'md' }: MoodPickerProps) {
  const circleSize = size === 'sm' ? 36 : 48

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-pewter">How are you feeling?</p>
      <div className="flex gap-2">
        {([1, 2, 3, 4, 5] as const).map((mood) => (
          <button
            key={mood}
            type="button"
            onClick={() => onChange(mood)}
            title={MOOD_LABELS[mood]}
            aria-label={`Mood ${mood}: ${MOOD_LABELS[mood]}`}
            aria-pressed={value === mood}
            style={{
              width: circleSize,
              height: circleSize,
              backgroundColor: value === mood ? MOOD_COLORS[mood] : undefined,
              borderColor: MOOD_COLORS[mood],
              borderWidth: 2,
              borderStyle: 'solid',
              borderRadius: '50%',
              opacity: value !== null && value !== mood ? 0.4 : 1,
              transform: value === mood ? 'scale(1.15)' : 'scale(1)',
              transition: 'all 150ms ease',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: size === 'sm' ? 12 : 14,
              fontWeight: 600,
              color: value === mood ? '#F5F0E8' : MOOD_COLORS[mood],
              background: value !== mood ? 'transparent' : undefined,
            }}
          >
            {mood}
          </button>
        ))}
      </div>
      {value && (
        <p className="text-xs text-pewter">
          {MOOD_LABELS[value]} — tap again to change
        </p>
      )}
    </div>
  )
}
