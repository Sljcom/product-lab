import { useNavigate } from "react-router-dom";
import { Mic, Sparkles, BarChart3 } from "lucide-react";
import Button from "@/components/ui/Button";

function OnboardingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to VoiceJournal
        </h1>
        <p className="mt-2 text-gray-500">
          Journal by speaking. Here's how it works:
        </p>

        <div className="mt-8 flex flex-col gap-6 text-left">
          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100">
              <Mic className="size-5 text-indigo-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Record your thoughts</p>
              <p className="text-sm text-gray-500">
                Tap the record button and talk about your day. 60 seconds is all you need.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-purple-100">
              <Sparkles className="size-5 text-purple-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">AI does the rest</p>
              <p className="text-sm text-gray-500">
                Your voice becomes a beautifully formatted journal entry with mood automatically detected.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-teal-100">
              <BarChart3 className="size-5 text-teal-600" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Track your patterns</p>
              <p className="text-sm text-gray-500">
                See your mood trends over time with weekly and monthly insights.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Button fullWidth size="lg" onClick={() => navigate("/record")}>
            Record My First Entry
          </Button>
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;
