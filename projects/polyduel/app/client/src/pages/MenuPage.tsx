import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function MenuPage() {
  const navigate = useNavigate();

  const startSoloGame = () => {
    // For now, start a local solo game with a random seed
    navigate("/play?mode=solo");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-60px)] px-4">
      <div className="max-w-md w-full space-y-4">
        <h1 className="text-3xl font-bold text-center mb-8">Play</h1>

        <Card className="space-y-3">
          <h2 className="font-semibold text-lg">Quick Match</h2>
          <p className="text-sm text-text-secondary">
            Get matched with a random opponent for a 1v1 duel.
          </p>
          <Button className="w-full" onClick={startSoloGame}>
            Find Match
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold text-lg">Solo Practice</h2>
          <p className="text-sm text-text-secondary">
            Play solo to practice your skills. No pressure.
          </p>
          <Button variant="secondary" className="w-full" onClick={startSoloGame}>
            Practice
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold text-lg">Challenge a Friend</h2>
          <p className="text-sm text-text-secondary">
            Create a private room and share the link.
          </p>
          <Button variant="secondary" className="w-full" disabled>
            Create Room (Coming Soon)
          </Button>
        </Card>

        <Card className="space-y-3">
          <h2 className="font-semibold text-lg">Daily Challenge</h2>
          <p className="text-sm text-text-secondary">
            Today&apos;s puzzle. Same for everyone. Compete on the leaderboard.
          </p>
          <Button
            variant="secondary"
            className="w-full"
            onClick={() => navigate("/daily")}
          >
            Play Today&apos;s Challenge
          </Button>
        </Card>
      </div>
    </div>
  );
}
