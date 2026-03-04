import { useEffect, useState } from 'react'
import { CheckCircle, AlertCircle, X } from 'lucide-react'

export type ToastType = 'success' | 'error'

interface ToastProps {
  message: string
  type?: ToastType
  duration?: number
  onDismiss: () => void
}

export function Toast({ message, type = 'success', duration = 3000, onDismiss }: ToastProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 300)
    }, duration)
    return () => clearTimeout(t)
  }, [duration, onDismiss])

  return (
    <div
      role="alert"
      className={[
        'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-elevated border text-sm font-medium transition-all duration-300',
        type === 'success' ? 'bg-twilight border-mist text-cream' : 'bg-twilight border-coral text-cream',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2',
      ].join(' ')}
    >
      {type === 'success' ? (
        <CheckCircle size={16} className="text-mood-5 shrink-0" />
      ) : (
        <AlertCircle size={16} className="text-coral shrink-0" />
      )}
      {message}
      <button
        type="button"
        onClick={() => { setVisible(false); setTimeout(onDismiss, 300) }}
        className="ml-2 text-pewter hover:text-cream transition-colors"
        aria-label="Dismiss"
      >
        <X size={14} />
      </button>
    </div>
  )
}

// Toast manager hook
import { useCallback } from 'react'

interface ToastState {
  id: string
  message: string
  type: ToastType
}

let listeners: Array<(toasts: ToastState[]) => void> = []
let toasts: ToastState[] = []

function notify(listeners: Array<(t: ToastState[]) => void>, t: ToastState[]) {
  listeners.forEach((l) => l(t))
}

export const toastEmitter = {
  show(message: string, type: ToastType = 'success') {
    const id = crypto.randomUUID()
    toasts = [...toasts, { id, message, type }]
    notify(listeners, toasts)
  },
  remove(id: string) {
    toasts = toasts.filter((t) => t.id !== id)
    notify(listeners, toasts)
  },
}

export function ToastContainer() {
  const [items, setItems] = useState<ToastState[]>([])

  useEffect(() => {
    listeners.push(setItems)
    return () => { listeners = listeners.filter((l) => l !== setItems) }
  }, [])

  const remove = useCallback((id: string) => toastEmitter.remove(id), [])

  return (
    <>
      {items.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} onDismiss={() => remove(t.id)} />
      ))}
    </>
  )
}
