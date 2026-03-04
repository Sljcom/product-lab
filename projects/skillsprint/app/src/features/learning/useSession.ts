import { useState, useCallback, useEffect } from "react";
import { useAuthStore } from "@/stores/authStore";
import { useSprint } from "@/features/catalog/useSprints";
import {
  getDueCards,
  getSeenCardIds,
} from "./useSpacedRepetition";
import type { SprintCard } from "@/types/sprint";
import { SESSION_CARD_COUNT, REVIEW_RATIO, QUIZ_INTERVAL } from "@/lib/constants";

interface SessionState {
  cards: SprintCard[];
  reviewCardIds: Set<string>;
  currentIndex: number;
  isLoading: boolean;
  isComplete: boolean;
  cardsReviewed: number;
  quizCorrect: number;
  quizIncorrect: number;
}

export function useSession(sprintId: string) {
  const profile = useAuthStore((s) => s.profile);
  const { data: sprint } = useSprint(sprintId);
  const [state, setState] = useState<SessionState>({
    cards: [],
    reviewCardIds: new Set(),
    currentIndex: 0,
    isLoading: true,
    isComplete: false,
    cardsReviewed: 0,
    quizCorrect: 0,
    quizIncorrect: 0,
  });

  useEffect(() => {
    if (!profile || !sprint) return;

    async function buildSession() {
      if (!profile || !sprint) return;
      const dueCards = await getDueCards(profile.id, sprintId);
      const seenIds = await getSeenCardIds(profile.id, sprintId);

      const reviewCardIds = new Set(dueCards.map((c) => c.card_id));
      const reviewTargetCount = Math.floor(
        SESSION_CARD_COUNT * REVIEW_RATIO
      );

      // Get review cards from sprint content
      const reviewCards = sprint.cards.filter(
        (c) => reviewCardIds.has(c.id) && c.type === "learn"
      ).slice(0, reviewTargetCount);

      // Get new cards (not yet seen)
      const newLearnCards = sprint.cards.filter(
        (c) => !seenIds.has(c.id) && c.type === "learn"
      );
      const newQuizCards = sprint.cards.filter(
        (c) => !seenIds.has(c.id) && c.type === "quiz"
      );

      // Build session: reviews + new cards
      const sessionCards: SprintCard[] = [...reviewCards];
      let learnCount = sessionCards.length;

      for (const card of newLearnCards) {
        if (sessionCards.length >= SESSION_CARD_COUNT) break;
        sessionCards.push(card);
        learnCount++;

        // Insert a quiz card every QUIZ_INTERVAL learn cards
        if (learnCount % QUIZ_INTERVAL === 0 && newQuizCards.length > 0) {
          const quiz = newQuizCards.shift();
          if (quiz) sessionCards.push(quiz);
        }
      }

      // If still no cards, session is complete for this sprint
      if (sessionCards.length === 0) {
        setState((s) => ({ ...s, isLoading: false, isComplete: true }));
        return;
      }

      setState((s) => ({
        ...s,
        cards: sessionCards,
        reviewCardIds: new Set(reviewCards.map((c) => c.id)),
        isLoading: false,
      }));
    }

    buildSession();
  }, [profile, sprint, sprintId]);

  const currentCard = state.cards[state.currentIndex];

  const advanceCard = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentIndex + 1;
      if (nextIndex >= prev.cards.length) {
        return { ...prev, isComplete: true };
      }
      return { ...prev, currentIndex: nextIndex };
    });
  }, []);

  const recordCardResult = useCallback(
    (result: { cardsReviewed?: number; quizCorrect?: number; quizIncorrect?: number }) => {
      setState((prev) => ({
        ...prev,
        cardsReviewed: prev.cardsReviewed + (result.cardsReviewed ?? 0),
        quizCorrect: prev.quizCorrect + (result.quizCorrect ?? 0),
        quizIncorrect: prev.quizIncorrect + (result.quizIncorrect ?? 0),
      }));
    },
    []
  );

  return {
    ...state,
    currentCard,
    advanceCard,
    recordCardResult,
    totalCards: state.cards.length,
    sprint,
  };
}
