import { useState } from "react";
import { Copy, Check, Link2 } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { shareLink } from "@/core/utils/share";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  tripName: string;
  inviteToken: string;
}

export function ShareModal({ isOpen, onClose, tripName, inviteToken }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/join/${inviteToken}`;

  async function handleCopy() {
    const success = await shareLink(shareUrl, `Join ${tripName} on TripKit`);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Invite People">
      <div className="space-y-4">
        <p className="text-sm text-gray-600">
          Share this link with friends to invite them to <strong>{tripName}</strong>.
          They can view the trip without signing up, or create a free account to contribute.
        </p>

        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 p-3">
          <Link2 className="h-4 w-4 shrink-0 text-gray-400" />
          <span className="flex-1 truncate text-sm text-gray-700">{shareUrl}</span>
          <Button size="sm" variant="secondary" onClick={() => void handleCopy()}>
            {copied ? (
              <><Check className="mr-1 h-3.5 w-3.5" /> Copied</>
            ) : (
              <><Copy className="mr-1 h-3.5 w-3.5" /> Copy</>
            )}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
