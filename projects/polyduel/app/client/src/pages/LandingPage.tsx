import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/Button";

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-60px)] px-4 text-center">
      {/* Hero */}
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="text-5xl md:text-7xl font-black tracking-tight">
          <span className="text-accent">Poly</span>Duel
        </h1>
        <p className="text-xl md:text-2xl text-text-secondary max-w-md mx-auto">
          Competitive puzzle game. Challenge anyone. No download needed.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
          <Button size="lg" onClick={() => navigate("/menu")}>
            Play Now
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate("/daily")}
          >
            Daily Challenge
          </Button>
        </div>
      </div>

      {/* How It Works */}
      <div className="mt-20 max-w-3xl mx-auto w-full">
        <h2 className="text-lg font-semibold text-text-secondary uppercase tracking-wider mb-8">
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <FeatureCard
            step="1"
            title="Click Play"
            description="No download, no account. Just open the link and start."
          />
          <FeatureCard
            step="2"
            title="Match Up"
            description="Get paired with an opponent instantly. Or challenge a friend."
          />
          <FeatureCard
            step="3"
            title="Clear & Compete"
            description="Clear lines, build combos, send garbage. Last one standing wins."
          />
        </div>
      </div>

      {/* Controls hint */}
      <div className="mt-16 text-xs text-text-secondary">
        <p>Keyboard: Arrow keys to move, Up/X to rotate, Space to drop, C to hold</p>
        <p className="mt-1">Touch: Swipe to move, Tap to rotate, Swipe down to drop</p>
      </div>
    </div>
  );
}

interface FeatureCardProps {
  step: string;
  title: string;
  description: string;
}

function FeatureCard({ step, title, description }: FeatureCardProps) {
  return (
    <div className="bg-bg-card border border-border rounded-xl p-5 text-center">
      <div className="w-10 h-10 bg-accent/20 text-accent rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
        {step}
      </div>
      <h3 className="font-semibold text-text-primary mb-1">{title}</h3>
      <p className="text-sm text-text-secondary">{description}</p>
    </div>
  );
}
