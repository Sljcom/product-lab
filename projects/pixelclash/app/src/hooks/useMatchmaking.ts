import { useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { useGameStore } from "@/stores/gameStore";
import { useAuthStore } from "@/stores/authStore";
import { getRandomPrompt } from "@/lib/prompts";
import { generateAIArt } from "@/lib/ai-opponent";
import { MATCHMAKING_TIMEOUT } from "@/lib/constants";

export function useMatchmaking() {
  const [isSearching, setIsSearching] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  const {
    setMatchId,
    setPhase,
    setPrompt,
    setOpponent,
    setOpponentGrid,
  } = useGameStore();
  const { user } = useAuthStore();

  const startAIMatch = useCallback(() => {
    const matchId = `ai-${Date.now()}`;
    const prompt = getRandomPrompt("easy");

    setMatchId(matchId);
    setOpponent(true, "PixelBot", null);
    setPrompt(prompt.text, prompt.category);
    setPhase("prompt-reveal");

    // Simulate AI drawing during drawing phase
    setTimeout(() => {
      const aiGrid = generateAIArt(prompt.text);
      setOpponentGrid(aiGrid);
    }, 65000); // Slightly after timer ends
  }, [setMatchId, setOpponent, setPrompt, setPhase, setOpponentGrid]);

  const startSearch = useCallback(async () => {
    setIsSearching(true);

    // Try to find a human opponent via Supabase Realtime
    const channel = supabase.channel("matchmaking", {
      config: { presence: { key: user?.id ?? "guest" } },
    });
    channelRef.current = channel;

    channel
      .on("presence", { event: "sync" }, () => {
        const state = channel.presenceState<{ userId: string }>();
        const others = Object.entries(state).filter(
          ([key]) => key !== (user?.id ?? "guest")
        );
        if (others.length > 0) {
          // Found a human opponent
          const opponent = others[0];
          if (opponent) {
            const [opponentKey] = opponent;
            clearTimeout(timeoutRef.current ?? undefined);
            setIsSearching(false);

            const matchId = `match-${Date.now()}`;
            const prompt = getRandomPrompt("medium");

            setMatchId(matchId);
            setOpponent(false, opponentKey, opponentKey);
            setPrompt(prompt.text, prompt.category);
            setPhase("prompt-reveal");
            channel.unsubscribe();
          }
        }
      })
      .subscribe(async () => {
        await channel.track({ userId: user?.id ?? "guest", searching: true });
      });

    // AI fallback after timeout
    timeoutRef.current = setTimeout(() => {
      channel.unsubscribe();
      setIsSearching(false);
      startAIMatch();
    }, MATCHMAKING_TIMEOUT * 1000);
  }, [user, setMatchId, setOpponent, setPrompt, setPhase, startAIMatch]);

  const cancelSearch = useCallback(() => {
    clearTimeout(timeoutRef.current ?? undefined);
    channelRef.current?.unsubscribe();
    setIsSearching(false);
  }, []);

  return { isSearching, startSearch, cancelSearch, startAIMatch };
}
