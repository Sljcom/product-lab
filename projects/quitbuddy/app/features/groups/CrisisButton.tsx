'use client';

import { useState } from 'react';
import { AlertCircle, Phone } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface CrisisButtonProps {
  groupId: string;
  onSend: (groupId: string) => Promise<void>;
}

export function CrisisButton({ groupId, onSend }: CrisisButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    setLoading(true);
    try {
      await onSend(groupId);
      setSent(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Crisis button — fixed at bottom of group feed */}
      <div className="sticky bottom-20 md:bottom-4 left-0 right-0 px-4 pb-2 pt-4 bg-gradient-to-t from-[#FAF7F2] to-transparent">
        <button
          onClick={() => setShowModal(true)}
          className="w-full flex items-center justify-center gap-2 h-12 rounded-xl bg-[#E8766A] text-white font-semibold text-sm transition-all hover:bg-[#D45F53] active:scale-[0.98] animate-pulse-slow"
          aria-label="I'm struggling right now — send support request to group"
          style={{
            animation: 'pulse 3s ease-in-out infinite',
          }}
        >
          <AlertCircle size={18} />
          I&apos;m struggling right now
        </button>
      </div>

      <Modal
        open={showModal}
        onClose={() => { if (!loading) { setShowModal(false); setSent(false); } }}
        title={sent ? 'Your group has been notified' : 'Reach out to your group'}
      >
        {sent ? (
          <div className="space-y-4">
            <div className="bg-[#4A7C59]/10 rounded-xl p-4 text-center">
              <p className="text-[#4A7C59] font-semibold mb-1">
                Message sent
              </p>
              <p className="text-sm text-[#7A7F88]">
                Your group members have been notified. You&apos;re not alone.
              </p>
            </div>

            <div className="border-t border-[#E8E4DE] pt-4 space-y-3">
              <p className="text-sm font-semibold text-[#2D3142]">
                Crisis resources (24/7):
              </p>
              <a
                href="tel:18006624357"
                className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] text-sm text-[#2D3142] hover:bg-[#F0EDE8] transition-colors"
              >
                <Phone size={16} className="text-[#4A7C59] shrink-0" />
                <span>
                  <strong>SAMHSA Helpline</strong>
                  <br />
                  <span className="text-[#7A7F88]">1-800-662-4357</span>
                </span>
              </a>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#FAF7F2] text-sm text-[#2D3142]">
                <AlertCircle size={16} className="text-[#6B9FCC] shrink-0" />
                <span>
                  <strong>Crisis Text Line</strong>
                  <br />
                  <span className="text-[#7A7F88]">Text HOME to 741741</span>
                </span>
              </div>
            </div>

            <p className="text-xs text-[#7A7F88] text-center">
              QuitBuddy provides peer support, not clinical care.
            </p>

            <Button fullWidth onClick={() => { setShowModal(false); setSent(false); }}>
              Close
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-[#7A7F88] leading-relaxed">
              Sending a support request will notify your group members that
              you&apos;re having a hard moment. It takes courage to reach out.
            </p>

            <div className="border border-[#E8E4DE] rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-[#7A7F88] uppercase tracking-wide">
                Crisis resources (24/7):
              </p>
              <p className="text-sm text-[#2D3142]">
                SAMHSA: <strong>1-800-662-4357</strong>
              </p>
              <p className="text-sm text-[#2D3142]">
                Crisis Text Line: <strong>Text HOME to 741741</strong>
              </p>
            </div>

            <p className="text-xs text-[#7A7F88]">
              QuitBuddy provides peer support, not clinical care. If this is a
              medical emergency, call 911.
            </p>

            <div className="flex gap-3">
              <Button
                variant="secondary"
                fullWidth
                onClick={() => setShowModal(false)}
              >
                Cancel
              </Button>
              <Button
                variant="crisis"
                fullWidth
                loading={loading}
                onClick={handleSend}
              >
                Send to group
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
