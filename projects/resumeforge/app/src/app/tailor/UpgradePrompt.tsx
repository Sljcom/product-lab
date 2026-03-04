"use client";

import Link from "next/link";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import { FREE_TIER_LIMIT } from "@/types/tailoring";

interface UpgradePromptProps {
  open: boolean;
  onClose: () => void;
  usesRemaining: number;
}

function UpgradePrompt({ open, onClose, usesRemaining }: UpgradePromptProps) {
  const isHardBlock = usesRemaining <= 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isHardBlock ? "Free limit reached" : "Running low on free tailorings"}
      size="sm"
    >
      <div className="text-center">
        {isHardBlock ? (
          <p className="text-sm text-gray-600">
            You&apos;ve used all {FREE_TIER_LIMIT} free tailorings this month.
            Upgrade to Pro for unlimited tailorings.
          </p>
        ) : (
          <p className="text-sm text-gray-600">
            You have <strong>{usesRemaining}</strong> free{" "}
            {usesRemaining === 1 ? "tailoring" : "tailorings"} left this month.
            Upgrade for unlimited access.
          </p>
        )}

        <div className="mt-6 space-y-3">
          <div className="rounded-lg border border-primary bg-blue-50 p-4">
            <p className="text-lg font-bold text-primary">$4.99/mo</p>
            <p className="text-xs text-gray-500">Unlimited tailorings</p>
          </div>
          <p className="text-xs text-gray-400">
            Or $39.99/yr (save 33%) &bull; $39.99 lifetime
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2">
          <Link href="/pricing">
            <Button className="w-full">View Plans</Button>
          </Link>
          {!isHardBlock && (
            <Button variant="ghost" onClick={onClose}>
              Continue with free plan
            </Button>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default UpgradePrompt;
