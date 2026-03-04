import { useCallback, useRef, useEffect } from "react";
import { useGameStore, type PlayerState } from "./gameStore";
import { useGameRealtime } from "./useGameRealtime";
import { supabase } from "@/lib/supabase";
import { calculatePoints, generateGameCode } from "@/lib/utils";
import { LEADERBOARD_DISPLAY_SECONDS } from "@/lib/constants";
import type { Question, GameSettings as DbGameSettings } from "@/types/database";

const BETWEEN_QUESTIONS_DELAY_MS = LEADERBOARD_DISPLAY_SECONDS * 1000;

export function useGame() {
  const store = useGameStore();
  const { broadcast, trackPresence } = useGameRealtime(store.gameId);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const questionStartRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const createGame = useCallback(async (deckId: string, settings: DbGameSettings) => {
    const code = generateGameCode();
    const { data, error } = await supabase
      .from("games")
      .insert({
        code,
        host_id: (await supabase.auth.getUser()).data.user?.id,
        deck_id: deckId,
        status: "lobby",
        settings,
        current_question: 0,
      })
      .select()
      .single();

    if (error) throw error;
    store.setGame(data.id, data.code, true, deckId);
    store.setSettings(settings.time_limit, settings.show_answers);
    store.setTeamMode(settings.scoring_mode === "team");
    return data;
  }, [store]);

  const joinGame = useCallback(async (code: string, displayName: string) => {
    const { data: game, error } = await supabase
      .from("games")
      .select("*")
      .eq("code", code.toUpperCase())
      .eq("status", "lobby")
      .single();

    if (error || !game) throw new Error("Game not found or already started");

    const { data: player, error: playerError } = await supabase
      .from("game_players")
      .insert({
        game_id: game.id,
        display_name: displayName,
      })
      .select()
      .single();

    if (playerError) throw playerError;

    store.setGame(game.id, game.code, false);
    store.setPlayerId(player.id);

    const settings = game.settings as DbGameSettings;
    store.setSettings(settings.time_limit, settings.show_answers);

    const playerState: PlayerState = {
      id: player.id,
      displayName,
      teamName: null,
      score: 0,
      correctCount: 0,
      streak: 0,
    };

    trackPresence(playerState);

    return game;
  }, [store, broadcast, trackPresence]);

  const startGame = useCallback(async (questions: Question[]) => {
    if (!store.gameId) return;

    await supabase
      .from("games")
      .update({ status: "playing", started_at: new Date().toISOString() })
      .eq("id", store.gameId);

    store.setQuestions(questions);
    broadcast({ type: "game:start", questions });

    setTimeout(() => {
      store.showQuestion(0);
      broadcast({ type: "question:show", index: 0 });
      startTimer();
    }, 1000);
  }, [store, broadcast]);

  function startTimer() {
    questionStartRef.current = Date.now();
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      const { timeRemaining } = useGameStore.getState();
      if (timeRemaining <= 0) {
        if (timerRef.current) clearInterval(timerRef.current);
        handleTimeUp();
        return;
      }
      store.setTimeRemaining(timeRemaining - 1);
    }, 1000);
  }

  function handleTimeUp() {
    const { currentQuestionIndex, questions, isHost } =
      useGameStore.getState();
    if (!isHost) return;

    const scores: Record<string, number> = {};
    for (const p of useGameStore.getState().players) {
      scores[p.id] = p.score;
    }

    broadcast({ type: "question:end", scores });
    store.setPhase("answer_reveal");

    setTimeout(() => {
      const nextIndex = currentQuestionIndex + 1;
      if (nextIndex >= questions.length) {
        void endGame();
      } else {
        store.showQuestion(nextIndex);
        broadcast({ type: "question:show", index: nextIndex });
        startTimer();
      }
    }, BETWEEN_QUESTIONS_DELAY_MS);
  }

  const submitAnswer = useCallback((selectedIndex: number) => {
    const state = useGameStore.getState();
    if (state.answerSubmitted || !state.currentQuestion || !state.playerId) return;

    const answerTimeMs = Date.now() - questionStartRef.current;
    const isCorrect = selectedIndex === state.currentQuestion.correct_index;
    const streak = state.players.find((p) => p.id === state.playerId)?.streak ?? 0;
    const points = calculatePoints(
      isCorrect,
      answerTimeMs,
      state.currentQuestion.time_limit,
      streak,
    );

    store.selectAnswer(selectedIndex);
    store.submitAnswer();

    if (isCorrect) {
      const currentScore = state.players.find((p) => p.id === state.playerId)?.score ?? 0;
      store.updatePlayerScore(state.playerId, currentScore + points);
    }

    broadcast({
      type: "player:answer",
      playerId: state.playerId,
      answerIndex: selectedIndex,
    });

    void supabase.from("game_answers").insert({
      game_id: state.gameId,
      player_id: state.playerId,
      question_id: state.currentQuestion.id,
      selected_index: selectedIndex,
      is_correct: isCorrect,
      answer_time_ms: answerTimeMs,
      points_awarded: points,
    });
  }, [store, broadcast]);

  const endGame = useCallback(async () => {
    if (!store.gameId) return;
    await supabase
      .from("games")
      .update({ status: "finished", finished_at: new Date().toISOString() })
      .eq("id", store.gameId);
    broadcast({ type: "game:end" });
    store.setPhase("finished");
  }, [store, broadcast]);

  return {
    ...store,
    createGame,
    joinGame,
    startGame,
    submitAnswer,
    endGame,
  };
}
