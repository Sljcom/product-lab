import { Sparkles, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/stores/app-store";

interface UpgradePromptProps {
  className?: string;
}

function getHoursUntilReset(resetsAt: string | null): number {
  if (!resetsAt) return 24;
  const now = new Date();
  const reset = new Date(resetsAt);
  const diffMs = reset.getTime() - now.getTime();
  return Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60)));
}

export function UpgradePrompt({ className }: UpgradePromptProps) {
  const { generationCount } = useAppStore();
  const hoursUntilReset = getHoursUntilReset(generationCount.resetsAt);

  return (
    <Card className={className}>
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-amber-100">
          <Sparkles className="size-6 text-amber-600" />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold text-surface-900">
            You've used all your free generations today
          </h3>
          <p className="text-sm text-surface-500">
            Upgrade to Pro for unlimited generations — $4.99/mo
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          onClick={() => {
            // Placeholder: will navigate to upgrade flow
            window.location.href = "/settings";
          }}
        >
          <Sparkles className="size-4" />
          Upgrade Now
        </Button>

        <div className="flex items-center gap-1.5 text-xs text-surface-400">
          <Clock className="size-3" />
          <span>
            Or wait — resets in {hoursUntilReset}{" "}
            {hoursUntilReset === 1 ? "hour" : "hours"}
          </span>
        </div>
      </div>
    </Card>
  );
}
