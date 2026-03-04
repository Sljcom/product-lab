import { useCallback, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { useGameStore } from "@/store/gameStore";
import { useGameChannel } from "@/hooks/useGameChannel";
import GameLobby from "@/features/lobby/GameLobby";
import PromptSelection from "./PromptSelection";
import PromptReveal from "./PromptReveal";
import SubmissionPhase from "./SubmissionPhase";
import TwistReveal from "./TwistReveal";
import VotingPhase from "./VotingPhase";
import RoundResults from "./RoundResults";
import FinalResults from "./FinalResults";
import Badge from "@/components/Badge";
import type { StoryPrompt } from "@/types/game";

function GameShell() {
  const phase = useGameStore((s) => s.phase);
  const currentRound = useGameStore((s) => s.currentRound);
  const settings = useGameStore((s) => s.settings);
  const roomCode = useGameStore((s) => s.roomCode);
  const playerId = useGameStore((s) => s.playerId);
  const isHost = useGameStore((s) => s.isHost);
  const getAuthor = useGameStore((s) => s.getAuthor);
  const currentPrompt = useGameStore((s) => s.currentRoundData()?.prompt);

  const { broadcast, broadcastState } = useGameChannel(roomCode);

  const phaseTimerRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    return () => {
      if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    };
  }, []);

  const schedulePhaseTransition = useCallback((fn: () => void, delay: number) => {
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current);
    phaseTimerRef.current = setTimeout(fn, delay);
  }, []);

  // Host actions
  const handleStartGame = useCallback(() => {
    useGameStore.getState().startGame();
    broadcast({
      type: "start_game",
      payload: {},
      senderId: playerId,
    });
    schedulePhaseTransition(() => {
      broadcast({
        type: "next_phase",
        payload: { phase: "prompt_selection" },
        senderId: playerId,
      });
      useGameStore.getState().setPhase("prompt_selection");
    }, 3000);
  }, [broadcast, playerId, schedulePhaseTransition]);

  const handleSelectPrompt = useCallback((prompt: StoryPrompt) => {
    useGameStore.getState().selectPrompt(prompt);
    broadcast({
      type: "select_prompt",
      payload: prompt as unknown as Record<string, unknown>,
      senderId: playerId,
    });
  }, [broadcast, playerId]);

  const handlePromptRevealComplete = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().setPhase("submission");
    broadcast({
      type: "next_phase",
      payload: { phase: "submission" },
      senderId: playerId,
    });
  }, [broadcast, playerId, isHost]);

  const handleSubmit = useCallback((text: string) => {
    useGameStore.getState().addSubmission(playerId, text);
    broadcast({
      type: "submission",
      payload: { playerId, text },
      senderId: playerId,
    });
  }, [broadcast, playerId]);

  const handleSubmissionTimerEnd = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().setPhase("twist_reveal");
    useGameStore.getState().setRevealIndex(-1);
    broadcast({
      type: "next_phase",
      payload: { phase: "twist_reveal", revealIndex: -1 },
      senderId: playerId,
    });
  }, [broadcast, playerId, isHost]);

  const handleRevealComplete = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().setPhase("voting");
    broadcast({
      type: "next_phase",
      payload: { phase: "voting" },
      senderId: playerId,
    });
  }, [broadcast, playerId, isHost]);

  const handleVote = useCallback((submissionPlayerId: string) => {
    useGameStore.getState().addVote(playerId, submissionPlayerId);
    broadcast({
      type: "vote",
      payload: { voterId: playerId, submissionPlayerId },
      senderId: playerId,
    });
  }, [broadcast, playerId]);

  const handleVoteTimerEnd = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().calculateRoundResults();
    broadcastState();
  }, [broadcastState, isHost]);

  const handleNextRound = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().advanceToNextRound();
    const newPhase = useGameStore.getState().phase;
    if (newPhase === "author_selection") {
      broadcast({
        type: "next_phase",
        payload: { phase: "author_selection" },
        senderId: playerId,
      });
      schedulePhaseTransition(() => {
        useGameStore.getState().setPhase("prompt_selection");
        broadcast({
          type: "next_phase",
          payload: { phase: "prompt_selection" },
          senderId: playerId,
        });
      }, 3000);
    } else {
      broadcastState();
    }
  }, [broadcast, broadcastState, playerId, isHost, schedulePhaseTransition]);

  const handlePlayAgain = useCallback(() => {
    if (!isHost()) return;
    useGameStore.getState().startGame();
    broadcast({
      type: "start_game",
      payload: {},
      senderId: playerId,
    });
    schedulePhaseTransition(() => {
      useGameStore.getState().setPhase("prompt_selection");
      broadcast({
        type: "next_phase",
        payload: { phase: "prompt_selection" },
        senderId: playerId,
      });
    }, 3000);
  }, [broadcast, playerId, isHost, schedulePhaseTransition]);

  const author = getAuthor();

  return (
    <div className="min-h-[calc(100vh-3.5rem)]">
      {/* Round indicator */}
      {phase !== "lobby" && phase !== "final_results" && (
        <div className="flex items-center justify-center gap-3 py-3 border-b border-slate-soft/30">
          <Badge variant="violet">Round {currentRound}/{settings.rounds}</Badge>
          {phase === "author_selection" && author && (
            <Badge variant="orange">{author.name} is the Author</Badge>
          )}
        </div>
      )}

      {/* Phase content */}
      <motion.div
        key={phase + currentRound}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {phase === "lobby" && (
          <GameLobby onStartGame={handleStartGame} />
        )}
        {phase === "author_selection" && author && (
          <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
            <motion.h2
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 12 }}
              className="font-heading text-3xl font-bold text-violet-400"
            >
              {author.name} is the Author!
            </motion.h2>
            <p className="text-lavender">Get ready to write your twists...</p>
          </div>
        )}
        {phase === "prompt_selection" && (
          <PromptSelection onSelect={handleSelectPrompt} />
        )}
        {phase === "prompt_reveal" && (
          <PromptReveal
            prompt={currentPrompt ?? { id: "", text: "", category: "everyday" }}
            onComplete={handlePromptRevealComplete}
          />
        )}
        {phase === "submission" && (
          <SubmissionPhase onSubmit={handleSubmit} onTimerEnd={handleSubmissionTimerEnd} />
        )}
        {phase === "twist_reveal" && (
          <TwistReveal onRevealComplete={handleRevealComplete} />
        )}
        {phase === "voting" && (
          <VotingPhase onVote={handleVote} onTimerEnd={handleVoteTimerEnd} />
        )}
        {phase === "round_results" && (
          <RoundResults onNext={handleNextRound} />
        )}
        {phase === "final_results" && (
          <FinalResults onPlayAgain={handlePlayAgain} />
        )}
      </motion.div>
    </div>
  );
}

export default GameShell;
