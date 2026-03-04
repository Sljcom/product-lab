import { useState, useCallback, useRef, useEffect } from "react";

interface TypingState {
  currentIndex: number;
  errors: Set<number>;
  correctChars: number;
  totalKeystrokes: number;
  startTime: number | null;
  endTime: number | null;
  isStarted: boolean;
  isFinished: boolean;
  wpm: number;
  accuracy: number;
  elapsedSeconds: number;
}

interface UseTypingReturn {
  state: TypingState;
  handleKeyDown: (e: KeyboardEvent) => void;
  reset: () => void;
}

function calculateWpm(correctChars: number, elapsedMs: number): number {
  if (elapsedMs <= 0) return 0;
  const minutes = elapsedMs / 60000;
  const words = correctChars / 5; // standard: 5 chars = 1 word
  return Math.round(words / minutes);
}

export function useTyping(
  text: string,
  enabled: boolean,
  onProgress?: (index: number, wpm: number) => void,
  onFinish?: (wpm: number, accuracy: number, timeSeconds: number) => void,
): UseTypingReturn {
  const [state, setState] = useState<TypingState>({
    currentIndex: 0,
    errors: new Set(),
    correctChars: 0,
    totalKeystrokes: 0,
    startTime: null,
    endTime: null,
    isStarted: false,
    isFinished: false,
    wpm: 0,
    accuracy: 100,
    elapsedSeconds: 0,
  });

  const stateRef = useRef(state);
  stateRef.current = state;
  const textRef = useRef(text);
  textRef.current = text;
  const timerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  // WPM update timer
  useEffect(() => {
    if (state.isStarted && !state.isFinished && state.startTime) {
      timerRef.current = setInterval(() => {
        const elapsed = Date.now() - (stateRef.current.startTime ?? Date.now());
        const wpm = calculateWpm(stateRef.current.correctChars, elapsed);
        setState((prev) => ({
          ...prev,
          wpm,
          elapsedSeconds: elapsed / 1000,
        }));
      }, 200);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state.isStarted, state.isFinished, state.startTime]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!enabled || stateRef.current.isFinished) return;

      // Ignore modifier keys, function keys, etc.
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "Shift" || e.key === "Tab" || e.key === "Escape") return;

      const currentText = textRef.current;
      const s = stateRef.current;

      if (e.key === "Backspace") {
        e.preventDefault();
        if (s.currentIndex > 0) {
          setState((prev) => {
            const newErrors = new Set(prev.errors);
            newErrors.delete(prev.currentIndex - 1);
            return {
              ...prev,
              currentIndex: prev.currentIndex - 1,
              errors: newErrors,
            };
          });
        }
        return;
      }

      // Only process single character keys
      if (e.key.length !== 1) return;
      e.preventDefault();

      const expectedChar = currentText[s.currentIndex];
      if (expectedChar === undefined) return;

      const isCorrect = e.key === expectedChar;
      const newIndex = s.currentIndex + 1;
      const now = Date.now();
      const startTime = s.startTime ?? now;

      setState((prev) => {
        const newErrors = new Set(prev.errors);
        if (!isCorrect) {
          newErrors.add(prev.currentIndex);
        }
        const newCorrectChars = isCorrect ? prev.correctChars + 1 : prev.correctChars;
        const newTotalKeystrokes = prev.totalKeystrokes + 1;
        const elapsed = now - startTime;
        const wpm = calculateWpm(newCorrectChars, elapsed);
        const accuracy = newTotalKeystrokes > 0
          ? Math.round((newCorrectChars / newTotalKeystrokes) * 1000) / 10
          : 100;

        const isFinished = newIndex >= currentText.length;

        if (isFinished && onFinish) {
          const timeSeconds = elapsed / 1000;
          setTimeout(() => onFinish(wpm, accuracy, timeSeconds), 0);
        }

        return {
          ...prev,
          currentIndex: newIndex,
          errors: newErrors,
          correctChars: newCorrectChars,
          totalKeystrokes: newTotalKeystrokes,
          startTime,
          isStarted: true,
          isFinished,
          endTime: isFinished ? now : null,
          wpm,
          accuracy,
          elapsedSeconds: elapsed / 1000,
        };
      });

      if (onProgress) {
        const elapsed = now - startTime;
        const currentWpm = calculateWpm(
          s.correctChars + (isCorrect ? 1 : 0),
          elapsed,
        );
        onProgress(newIndex, currentWpm);
      }
    },
    [enabled, onProgress, onFinish],
  );

  const reset = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setState({
      currentIndex: 0,
      errors: new Set(),
      correctChars: 0,
      totalKeystrokes: 0,
      startTime: null,
      endTime: null,
      isStarted: false,
      isFinished: false,
      wpm: 0,
      accuracy: 100,
      elapsedSeconds: 0,
    });
  }, []);

  return { state, handleKeyDown, reset };
}
