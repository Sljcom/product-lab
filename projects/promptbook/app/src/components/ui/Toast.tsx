import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

let _addToast: ((toast: Omit<Toast, 'id'>) => void) | null = null;

export function useToast() {
  const show = useCallback((message: string, type: Toast['type'] = 'success') => {
    _addToast?.({ message, type });
  }, []);
  return { show };
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  _addToast = (toast) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2 rounded-lg border border-pb-border bg-pb-surface px-4 py-3 shadow-xl pointer-events-auto"
          >
            {toast.type === 'success' && <CheckCircle size={16} className="text-pb-success shrink-0" />}
            {toast.type === 'error' && <XCircle size={16} className="text-pb-error shrink-0" />}
            {toast.type === 'info' && <AlertCircle size={16} className="text-pb-violet shrink-0" />}
            <span className="text-sm text-pb-body">{toast.message}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
