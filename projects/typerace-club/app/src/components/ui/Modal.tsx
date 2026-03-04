import { AnimatePresence, motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
}

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  maxWidth = 'max-w-md',
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-ink/80 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`fixed inset-0 flex items-center justify-center z-50 p-4`}
          >
            <div
              className={`bg-slate-deep border border-mist rounded-card shadow-card w-full ${maxWidth} relative`}
            >
              {/* Header */}
              {title && (
                <div className="flex items-center justify-between p-6 border-b border-mist">
                  <h2 className="font-heading font-semibold text-lg text-cloud">
                    {title}
                  </h2>
                  <button
                    onClick={onClose}
                    className="text-fog hover:text-cloud transition-colors p-1 rounded"
                    aria-label="Close"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
              {/* Body */}
              <div className={title ? 'p-6' : 'p-6'}>{children}</div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
