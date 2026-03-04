import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function DailyPage() {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0] ?? "Unknown";

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-60px)] px-4">
      <div className="max-w-md w-full space-y-6 text-center">
        <div>
          <h1 className="text-3xl font-bold">Daily Challenge</h1>
          <p className="text-text-secondary mt-1">{today}</p>
        </div>

        <Card className="space-y-4">
          <p className="text-sm text-text-secondary">
            Same puzzle for everyone. How high can you score?
          </p>
          <Button
            size="lg"
            className="w-full"
            onClick={() => navigate("/play?mode=daily")}
          >
            Play Today&apos;s Challenge
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold text-lg">Today&apos;s Leaderboard</h2>
          <div className="text-sm text-text-secondary py-8">
            Leaderboard coming soon. Play to set today&apos;s first score!
          </div>
        </Card>

        <p className="text-xs text-text-secondary">
          New challenge every day at midnight UTC.
          Create an account to track your streak.
        </p>
      </div>
    </div>
  );
}
