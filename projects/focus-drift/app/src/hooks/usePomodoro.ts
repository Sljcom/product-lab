import { useEffect, useRef } from "react";
import { usePomodoroStore } from "@/stores/pomodoroStore";

/**
 * Hook that drives the Pomodoro timer interval.
 * Must be mounted in exactly one place (PomodoroTimer component).
 * The actual state lives in usePomodoroStore (Zustand) so it's
 * accessible from any component (e.g. Header mini-timer).
 */
export function usePomodoro() {
  const running = usePomodoroStore((s) => s.running);
  const tick = usePomodoroStore((s) => s.tick);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        tick();
      }, 1000);
    } else if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [running, tick]);
}
