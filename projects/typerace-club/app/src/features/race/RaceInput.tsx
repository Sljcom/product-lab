import { useEffect, useRef, useCallback } from 'react'
import { useRaceStore } from '@/store/race.store'

interface RaceInputProps {
  onComplete?: () => void
}

export function RaceInput({ onComplete }: RaceInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const { text, currentIndex, status, typeChar, deleteChar } = useRaceStore()

  useEffect(() => {
    if (status === 'racing') {
      inputRef.current?.focus()
    }
  }, [status])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLInputElement>) => {
    if (status !== 'racing' || !text) return

    e.preventDefault()

    if (e.key === 'Backspace') {
      deleteChar()
      return
    }

    // Accept printable characters only
    if (e.key.length === 1) {
      typeChar(e.key)

      // Check if race is complete
      if (currentIndex + 1 >= text.text.length) {
        onComplete?.()
      }
    }
  }, [status, text, currentIndex, typeChar, deleteChar, onComplete])

  if (status !== 'racing' && status !== 'countdown') return null

  return (
    <input
      ref={inputRef}
      type="text"
      className="absolute size-0 opacity-0"
      onKeyDown={handleKeyDown}
      readOnly
      aria-label="Type here to race"
      tabIndex={0}
    />
  )
}
