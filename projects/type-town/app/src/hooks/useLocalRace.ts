import { useState, useCallback, useRef, useEffect } from "react";
import type { RaceParticipant, RaceResult, RaceStatus } from "@/types/race";
import type { TextPassage } from "@/types/text";
import { generateId, getPlayerColor, generateGuestName } from "@/lib/utils";

interface BotConfig {
  name: string;
  baseWpm: number;
  variance: number;
}

const BOT_CONFIGS: BotConfig[] = [
  { name: "SpeedyBot", baseWpm: 55, variance: 10 },
  { name: "TypeMaster", baseWpm: 70, variance: 15 },
  { name: "QuickKeys", baseWpm: 45, variance: 8 },
  { name: "WordRunner", baseWpm: 60, variance: 12 },
  { name: "FlashType", baseWpm: 50, variance: 10 },
];

interface UseLocalRaceReturn {
  status: RaceStatus;
  participants: RaceParticipant[];
  results: RaceResult[];
  countdown: number | null;
  localPlayerId: string;
  startRace: () => void;
  updateLocalProgress: (charIndex: number, wpm: number) => void;
  finishLocal: (wpm: number, accuracy: number, timeSeconds: number) => void;
  reset: () => void;
}

export function useLocalRace(
  passage: TextPassage | null,
  playerName: string,
  botCount?: number,
): UseLocalRaceReturn {
  const [status, setStatus] = useState<RaceStatus>("waiting");
  const [participants, setParticipants] = useState<RaceParticipant[]>([]);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [countdown, setCountdown] = useState<number | null>(null);
  const localPlayerIdRef = useRef(generateId());
  const botIntervalsRef = useRef<ReturnType<typeof setInterval>[]>([]);
  const countdownTimerRef = useRef<ReturnType<typeof setInterval>>(undefined);

  // Initialize participants when passage changes
  useEffect(() => {
    if (!passage) return;

    const numBots = botCount ?? Math.floor(Math.random() * 3) + 2;
    const localPlayer: RaceParticipant = {
      id: localPlayerIdRef.current,
      roomId: "local",
      userId: null,
      guestName: playerName || generateGuestName(),
      displayName: playerName || generateGuestName(),
      joinedAt: new Date().toISOString(),
      progress: 0,
      wpm: 0,
      finished: false,
      color: getPlayerColor(0),
    };

    const bots: RaceParticipant[] = Array.from({ length: numBots }, (_, i) => {
      const config = BOT_CONFIGS[i % BOT_CONFIGS.length]!;
      return {
        id: generateId(),
        roomId: "local",
        userId: null,
        guestName: config.name,
        displayName: config.name,
        joinedAt: new Date().toISOString(),
        progress: 0,
        wpm: 0,
        finished: false,
        color: getPlayerColor(i + 1),
      };
    });

    setParticipants([localPlayer, ...bots]);
    setResults([]);
    setStatus("waiting");
  }, [passage, playerName, botCount]);

  const startRace = useCallback(() => {
    if (!passage) return;

    setStatus("countdown");
    let count = 3;
    setCountdown(count);

    countdownTimerRef.current = setInterval(() => {
      count--;
      if (count > 0) {
        setCountdown(count);
      } else {
        setCountdown(null);
        setStatus("racing");
        clearInterval(countdownTimerRef.current);

        // Start bot simulation
        setParticipants((prev) => {
          const bots = prev.filter((p) => p.id !== localPlayerIdRef.current);
          const botIntervals = bots.map((bot, i) => {
            const config = BOT_CONFIGS[i % BOT_CONFIGS.length]!;
            const actualWpm = config.baseWpm + (Math.random() * config.variance * 2 - config.variance);
            const charsPerSecond = (actualWpm * 5) / 60;
            let currentProgress = 0;

            const interval = setInterval(() => {
              currentProgress += charsPerSecond * 0.1 + (Math.random() * 2 - 1);
              currentProgress = Math.max(0, currentProgress);
              const progressPct = Math.min(currentProgress / passage.charCount, 1);

              if (progressPct >= 1) {
                clearInterval(interval);
                setParticipants((p) =>
                  p.map((pp) =>
                    pp.id === bot.id
                      ? { ...pp, progress: 1, wpm: Math.round(actualWpm), finished: true }
                      : pp,
                  ),
                );
                setResults((prev) => {
                  const result: RaceResult = {
                    id: generateId(),
                    roomId: "local",
                    userId: null,
                    guestName: bot.displayName,
                    displayName: bot.displayName,
                    wpm: Math.round(actualWpm),
                    accuracy: 92 + Math.random() * 7,
                    timeSeconds: passage.charCount / charsPerSecond,
                    rank: prev.length + 1,
                    completedAt: new Date().toISOString(),
                  };
                  return [...prev, result];
                });
              } else {
                setParticipants((p) =>
                  p.map((pp) =>
                    pp.id === bot.id
                      ? { ...pp, progress: progressPct, wpm: Math.round(actualWpm + (Math.random() * 10 - 5)) }
                      : pp,
                  ),
                );
              }
            }, 100);

            return interval;
          });

          botIntervalsRef.current = botIntervals;
          return prev;
        });
      }
    }, 1000);
  }, [passage]);

  const updateLocalProgress = useCallback((charIndex: number, wpm: number) => {
    if (!passage) return;
    const progressPct = charIndex / passage.charCount;
    setParticipants((prev) =>
      prev.map((p) =>
        p.id === localPlayerIdRef.current
          ? { ...p, progress: progressPct, wpm }
          : p,
      ),
    );
  }, [passage]);

  const finishLocal = useCallback((wpm: number, accuracy: number, timeSeconds: number) => {
    // Stop bots
    botIntervalsRef.current.forEach(clearInterval);
    botIntervalsRef.current = [];

    setParticipants((prev) =>
      prev.map((p) =>
        p.id === localPlayerIdRef.current
          ? { ...p, progress: 1, wpm, finished: true }
          : p,
      ),
    );

    setResults((prev) => {
      const result: RaceResult = {
        id: generateId(),
        roomId: "local",
        userId: null,
        guestName: null,
        displayName: playerName || "You",
        wpm,
        accuracy,
        timeSeconds,
        rank: prev.length + 1,
        completedAt: new Date().toISOString(),
      };
      const all = [...prev, result].sort((a, b) => b.wpm - a.wpm);
      return all.map((r, i) => ({ ...r, rank: i + 1 }));
    });

    setStatus("finished");
  }, [playerName]);

  const reset = useCallback(() => {
    botIntervalsRef.current.forEach(clearInterval);
    botIntervalsRef.current = [];
    if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    setStatus("waiting");
    setResults([]);
    setCountdown(null);
    // Re-initialize participants with the same localPlayerId for consistent identity
    if (passage) {
      const numBots = botCount ?? Math.floor(Math.random() * 3) + 2;
      const localPlayer: RaceParticipant = {
        id: localPlayerIdRef.current,
        roomId: "local",
        userId: null,
        guestName: playerName || generateGuestName(),
        displayName: playerName || generateGuestName(),
        joinedAt: new Date().toISOString(),
        progress: 0,
        wpm: 0,
        finished: false,
        color: getPlayerColor(0),
      };
      const bots: RaceParticipant[] = Array.from({ length: numBots }, (_, i) => {
        const config = BOT_CONFIGS[i % BOT_CONFIGS.length]!;
        return {
          id: generateId(),
          roomId: "local",
          userId: null,
          guestName: config.name,
          displayName: config.name,
          joinedAt: new Date().toISOString(),
          progress: 0,
          wpm: 0,
          finished: false,
          color: getPlayerColor(i + 1),
        };
      });
      setParticipants([localPlayer, ...bots]);
    }
  }, [passage, playerName, botCount]);

  // Cleanup
  useEffect(() => {
    return () => {
      botIntervalsRef.current.forEach(clearInterval);
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
    };
  }, []);

  return {
    status,
    participants,
    results,
    countdown,
    localPlayerId: localPlayerIdRef.current,
    startRace,
    updateLocalProgress,
    finishLocal,
    reset,
  };
}
