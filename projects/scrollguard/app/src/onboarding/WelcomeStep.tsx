import { Button } from "@/components/ui/Button";

interface WelcomeStepProps {
  onNext: () => void;
  onSkip: () => void;
}

export function WelcomeStep({ onNext, onSkip }: WelcomeStepProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <span className="mb-6 text-6xl">🛡️</span>
      <h1 className="text-3xl font-bold text-gray-900">
        Welcome to ScrollGuard
      </h1>
      <p className="mt-2 text-lg text-gray-500">
        A fitness tracker for your attention
      </p>

      <div className="mt-8 max-w-md space-y-4 text-left">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-lg">📊</span>
          <div>
            <p className="font-medium text-gray-800">
              See your content diet
            </p>
            <p className="text-sm text-gray-500">
              Beautiful charts showing how you spend your browsing time across
              social media, news, entertainment, work, and more.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-lg">⏱️</span>
          <div>
            <p className="font-medium text-gray-800">Set content budgets</p>
            <p className="text-sm text-gray-500">
              Choose how much time you want to spend on each category. Get
              gentle nudges — never hard blocks.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="mt-0.5 text-lg">🔒</span>
          <div>
            <p className="font-medium text-gray-800">
              100% private — data stays on your device
            </p>
            <p className="text-sm text-gray-500">
              No account needed. No servers. No tracking. All your browsing
              data stays in your browser.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3">
        <Button onClick={onNext} size="lg">
          Set Up Content Budgets
        </Button>
        <Button onClick={onSkip} variant="ghost" size="md">
          Skip — I'll explore later
        </Button>
      </div>
    </div>
  );
}
