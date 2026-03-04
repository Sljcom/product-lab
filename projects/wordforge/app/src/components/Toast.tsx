import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, Info } from 'lucide-react'
import { useEffect, useRef } from 'react'
import clsx from 'clsx'

export type ToastType = 'success' | 'error' | 'info'

export interface ToastMessage {
  id: string
  message: string
  type: ToastType
}

interface ToastProps {
  toasts: ToastMessage[]
  onDismiss: (id: string) => void
}

function SingleToast({ toast, onDismiss }: { toast: ToastMessage; onDismiss: (id: string) => void }) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    timer.current = setTimeout(() => {
      onDismiss(toast.id)
    }, 2000)
    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [toast.id, onDismiss])

  const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? XCircle : Info
  const iconColor = toast.type === 'success' ? '#10B981' : toast.type === 'error' ? '#EF4444' : '#F59E0B'

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      onClick={() => onDismiss(toast.id)}
      role="status"
      aria-live="polite"
      className={clsx(
        'flex items-center gap-2 px-4 py-2.5 rounded-xl shadow-lg cursor-pointer',
        'border border-white/20',
        {
          'bg-emerald-700 text-white': toast.type === 'success',
          'bg-red-700 text-white': toast.type === 'error',
          'bg-amber-600 text-white': toast.type === 'info',
        }
      )}
    >
      <Icon size={16} color="white" aria-hidden />
      <span
        className="text-sm font-medium"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        {toast.message}
      </span>
    </motion.div>
  )
}

export function Toast({ toasts, onDismiss }: ToastProps) {
  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none"
      aria-label="Notifications"
    >
      <AnimatePresence>
        {toasts.map(toast => (
          <div key={toast.id} className="pointer-events-auto">
            <SingleToast toast={toast} onDismiss={onDismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  )
}
