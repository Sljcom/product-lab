import { useCallback, useEffect, useRef } from 'react'
import { useRecordingStore } from '@/stores/useRecordingStore'

// Browser API types
interface SpeechRecognitionEvent extends Event {
  results: SpeechRecognitionResultList
  resultIndex: number
}

interface SpeechRecognitionResultList {
  readonly length: number
  item(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
}

interface SpeechRecognitionResult {
  readonly length: number
  readonly isFinal: boolean
  item(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
}

interface SpeechRecognitionAlternative {
  readonly transcript: string
  readonly confidence: number
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean
  interimResults: boolean
  lang: string
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: Event) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance
  }
}

export function isSpeechRecognitionSupported(): boolean {
  return !!(window.SpeechRecognition ?? window.webkitSpeechRecognition)
}

export function useSpeechRecognition() {
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const {
    isRecording,
    setRecording,
    setTranscript,
    setInterimTranscript,
    setDuration,
    transcript,
    reset,
  } = useRecordingStore()

  const startRecording = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition ?? window.webkitSpeechRecognition
    if (!SpeechRecognition) return

    const recognition = new SpeechRecognition()
    recognition.continuous = true
    recognition.interimResults = true
    recognition.lang = navigator.language || 'en-US'

    let finalTranscript = ''

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i]
        if (result) {
          const text = result[0]?.transcript ?? ''
          if (result.isFinal) {
            finalTranscript += text
          } else {
            interim += text
          }
        }
      }
      setTranscript(finalTranscript)
      setInterimTranscript(interim)
    }

    recognition.onerror = () => {
      stopRecording()
    }

    recognition.onend = () => {
      if (isRecording) {
        // Auto-restart if still supposed to be recording
        try {
          recognition.start()
        } catch {
          stopRecording()
        }
      }
    }

    recognitionRef.current = recognition
    recognition.start()
    setRecording(true)

    // Duration timer
    let secs = 0
    timerRef.current = setInterval(() => {
      secs++
      setDuration(secs)
    }, 1000)
  }, [isRecording, setRecording, setTranscript, setInterimTranscript, setDuration])

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.onend = null
      recognitionRef.current.stop()
      recognitionRef.current = null
    }
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    setRecording(false)
    setInterimTranscript('')
  }, [setRecording, setInterimTranscript])

  const resetRecording = useCallback(() => {
    stopRecording()
    reset()
  }, [stopRecording, reset])

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.onend = null
        recognitionRef.current.stop()
      }
      if (timerRef.current) {
        clearInterval(timerRef.current)
      }
    }
  }, [])

  return {
    isRecording,
    transcript,
    startRecording,
    stopRecording,
    resetRecording,
    isSupported: isSpeechRecognitionSupported(),
  }
}
