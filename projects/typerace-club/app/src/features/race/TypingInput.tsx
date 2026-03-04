import { useEffect, useRef } from 'react';
import { useRaceStore } from '@/stores/raceStore';

/** Hidden input that captures all keystrokes for the race. Auto-focuses when race is active. */
export function TypingInput() {
  const { status, onKeyPress } = useRaceStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (status === 'active') {
      inputRef.current?.focus();
    }
  }, [status]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent default for tab key
    if (e.key === 'Tab') {
      e.preventDefault();
      return;
    }
    // Only handle printable characters and backspace
    if (e.key === 'Backspace' || (e.key.length === 1 && !e.ctrlKey && !e.metaKey)) {
      e.preventDefault();
      onKeyPress(e.key);
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      className="absolute opacity-0 pointer-events-none w-0 h-0"
      onKeyDown={handleKeyDown}
      readOnly
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
