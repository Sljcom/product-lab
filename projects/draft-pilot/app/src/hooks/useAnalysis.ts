import { useEffect, useRef } from 'react'
import { analyzeText } from '@/lib/analyzer'
import { useEditorStore } from '@/stores/useEditorStore'

const DEBOUNCE_MS = 300

/**
 * Debounced text analysis hook.
 * Runs the full analysis pipeline after the user stops typing for 300ms.
 */
export function useAnalysis(text: string) {
  const setAnalysis = useEditorStore((s) => s.setAnalysis)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()

  useEffect(() => {
    clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      const result = analyzeText(text)
      setAnalysis(result)
    }, DEBOUNCE_MS)

    return () => clearTimeout(timerRef.current)
  }, [text, setAnalysis])
}
