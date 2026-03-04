import { Button } from "@/components/ui/Button";

interface CompleteStepProps {
  onClose: () => void;
}

export function CompleteStep({ onClose }: CompleteStepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="mb-6 text-6xl">🎉</span>
      <h2 className="text-2xl font-bold text-gray-900">You're all set!</h2>
      <p className="mt-2 max-w-md text-gray-500">
        ScrollGuard is now tracking in the background. Keep browsing normally —
        check back tomorrow to see your first content diet report.
      </p>

      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full bg-green-100">
            <span className="text-lg">✓</span>
          </div>
          <div className="text-left">
            <p className="font-medium text-gray-800">Tracking is active</p>
            <p className="text-sm text-gray-500">
              Click the 🛡️ icon in your toolbar anytime to see your stats
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <Button onClick={onClose} size="lg">
          Close & Start Browsing
        </Button>
      </div>
    </div>
  );
}
