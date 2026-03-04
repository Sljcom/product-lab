'use client';

import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface SlipModalProps {
  open: boolean;
  habitName: string;
  onClose: () => void;
  onConfirm: () => void;
}

export function SlipModal({
  open,
  habitName,
  onClose,
  onConfirm,
}: SlipModalProps) {
  return (
    <Modal open={open} onClose={onClose} title="It's okay. Keep going.">
      <div className="space-y-4">
        <p className="text-sm text-[#7A7F88] leading-relaxed">
          Slipping doesn&apos;t erase your progress. Every day you tried still
          counts. Logging this honestly is a sign of strength — not weakness.
        </p>
        <div className="bg-[#FAF7F2] rounded-xl p-4 text-sm text-[#2D3142]">
          <p>
            Your streak with <strong>{habitName}</strong> will restart from
            today. Your total journey and previous check-ins are saved.
          </p>
        </div>
        <p className="text-xs text-[#7A7F88]">
          Progress isn&apos;t linear. What matters is that you&apos;re trying.
        </p>
        <div className="flex gap-3 pt-2">
          <Button variant="secondary" fullWidth onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" fullWidth onClick={onConfirm}>
            Log the slip
          </Button>
        </div>
      </div>
    </Modal>
  );
}
