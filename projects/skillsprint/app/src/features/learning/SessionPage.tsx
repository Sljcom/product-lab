import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useSession } from "./useSession";
import { LearningCard } from "./LearningCard";
import { QuizCard } from "./QuizCard";
import { SessionComplete } from "./SessionComplete";
import { upsertCardProgress } from "./useSpacedRepetition";
import { calculateSessionXP } from "@/features/gamification/XPSystem";
import { awardXP } from "@/features/gamification/XPSystem";
import { updateStreak } from "@/features/gamification/StreakManager";
import { useAuthStore } from "@/stores/authStore";
import { useAppStore } from "@/stores/appStore";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Spinner } from "@/components/ui/Spinner";
import { supabase } from "@/lib/supabase";

export function SessionPage() {
  const { sprintId } = useParams<{ sprintId: string }>();
  const navigate = useNavigate();
  const profile = useAuthStore((s) => s.profile);
  const { setProfile } = useAuthStore();
  const { showCelebrationModal } = useAppStore();

  const session = useSession(sprintId ?? "");
  const [sessionResult, setSessionResult] = useState<{
    xpEarned: number;
    newStreak: number;
  } | null>(null);

  if (session.isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  // Session fully complete — show results
  if (session.isComplete && sessionResult) {
    return (
      <SessionComplete
        xpEarned={sessionResult.xpEarned}
        cardsReviewed={session.cardsReviewed}
        quizCorrect={session.quizCorrect}
        quizIncorrect={session.quizIncorrect}
        newStreak={sessionResult.newStreak}
        sprintTitle={session.sprint?.title ?? ""}
      />
    );
  }

  // No more cards to learn — sprint is complete
  if (session.isComplete && !sessionResult) {
    finalizeSession();
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  async function finalizeSession() {
    if (!profile || !sprintId) return;

    const xpEarned = calculateSessionXP(
      session.cardsReviewed,
      session.quizCorrect,
      session.quizIncorrect
    );

    const [xpResult, streakResult] = await Promise.all([
      awardXP(profile.id, xpEarned),
      updateStreak(profile.id),
    ]);

    // Record session in DB
    await supabase.from("sessions").insert({
      user_id: profile.id,
      sprint_id: sprintId,
      cards_reviewed: session.cardsReviewed,
      xp_earned: xpEarned,
    });

    // Update user sprint progress
    await supabase
      .from("user_sprints")
      .update({
        cards_completed: session.cardsReviewed,
      })
      .eq("user_id", profile.id)
      .eq("sprint_id", sprintId);

    // Update local profile
    setProfile({
      ...profile,
      total_xp: xpResult.newTotalXP,
      level: xpResult.newLevel,
      current_streak: streakResult.newStreak,
    });

    if (xpResult.leveledUp) {
      showCelebrationModal(
        "level_up",
        `You reached Level ${xpResult.newLevel}!`
      );
    }

    setSessionResult({
      xpEarned,
      newStreak: streakResult.newStreak,
    });
  }

  async function handleLearnResult(quality: "got_it" | "need_practice") {
    if (!profile || !session.currentCard) return;

    await upsertCardProgress(
      profile.id,
      sprintId ?? "",
      session.currentCard.id,
      quality
    );

    session.recordCardResult({ cardsReviewed: 1 });
    session.advanceCard();
  }

  function handleQuizResult(correct: boolean) {
    session.recordCardResult(
      correct ? { quizCorrect: 1 } : { quizIncorrect: 1 }
    );
    session.advanceCard();
  }

  if (!session.currentCard) return null;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/dashboard")}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          aria-label="Exit session"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="flex-1">
          <ProgressBar
            value={session.currentIndex}
            max={session.totalCards}
            color="primary"
          />
        </div>
        <span className="text-sm font-medium text-gray-400">
          {session.currentIndex + 1}/{session.totalCards}
        </span>
      </div>

      {session.currentCard.type === "learn" ? (
        <LearningCard
          key={session.currentCard.id}
          card={session.currentCard}
          onResult={handleLearnResult}
        />
      ) : (
        <QuizCard
          key={session.currentCard.id}
          card={session.currentCard}
          onResult={handleQuizResult}
        />
      )}
    </div>
  );
}
