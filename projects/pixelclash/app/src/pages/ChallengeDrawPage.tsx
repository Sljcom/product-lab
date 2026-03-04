import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { PageTransition } from "@/components/layout/PageTransition";
import { DrawingPhase } from "@/components/game/DrawingPhase";
import { useGameStore } from "@/stores/gameStore";
import { getRandomPrompt } from "@/lib/prompts";

export function ChallengeDrawPage() {
  const { setPrompt, setPhase } = useGameStore();
  const navigate = useNavigate();

  useEffect(() => {
    const p = getRandomPrompt("easy");
    setPrompt(p.text, p.category);
    setPhase("drawing");
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleTimeUp = () => {
    navigate("/challenge");
  };

  return (
    <AppLayout hideFooter>
      <PageTransition>
        <DrawingPhase onTimeUp={handleTimeUp} />
      </PageTransition>
    </AppLayout>
  );
}
