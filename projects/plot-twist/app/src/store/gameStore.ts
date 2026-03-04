import { create } from "zustand";
import type { GameState, GamePhase, Player, GameSettings, Submission, RoundData, StoryPrompt } from "@/types/game";
import { generateRoomCode, generatePlayerId } from "@/lib/utils";

interface GameStore extends GameState {
  playerId: string;
  playerName: string;

  // Room actions
  createRoom: (name: string, settings: GameSettings) => void;
  joinRoom: (code: string, name: string) => void;
  setPlayerId: (id: string) => void;
  setPlayerName: (name: string) => void;

  // State sync
  setFullState: (state: GameState) => void;
  setPhase: (phase: GamePhase) => void;

  // Player management
  addPlayer: (player: Player) => void;
  removePlayer: (id: string) => void;
  updatePlayerConnection: (id: string, connected: boolean) => void;

  // Game flow
  startGame: () => void;
  selectPrompt: (prompt: StoryPrompt) => void;
  addSubmission: (playerId: string, text: string) => void;
  addVote: (voterId: string, submissionPlayerId: string) => void;
  setRevealIndex: (index: number) => void;
  advanceToNextRound: () => void;

  // Score
  calculateRoundResults: () => void;

  // Getters
  isHost: () => boolean;
  isAuthor: () => boolean;
  currentRoundData: () => RoundData | undefined;
  getAuthor: () => Player | undefined;
  getPlayer: (id: string) => Player | undefined;
  getMySubmission: () => Submission | undefined;
  hasVoted: () => boolean;
  sortedPlayers: () => Player[];

  // Reset
  reset: () => void;
}

const initialState: GameState = {
  roomCode: "",
  phase: "lobby",
  players: [],
  settings: { rounds: 5, submissionTimer: 60, familyFriendly: false },
  currentRound: 0,
  rounds: [],
  hostId: "",
  revealIndex: -1,
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,
  playerId: generatePlayerId(),
  playerName: "",

  createRoom: (name, settings) => {
    const id = get().playerId;
    const code = generateRoomCode();
    set({
      roomCode: code,
      playerName: name,
      hostId: id,
      settings,
      players: [{
        id,
        name,
        isHost: true,
        score: 0,
        isConnected: true,
        joinedAt: Date.now(),
      }],
      phase: "lobby",
    });
  },

  joinRoom: (code, name) => {
    set({
      roomCode: code.toUpperCase(),
      playerName: name,
    });
  },

  setPlayerId: (id) => set({ playerId: id }),
  setPlayerName: (name) => set({ playerName: name }),

  setFullState: (state) => set(state),
  setPhase: (phase) => set({ phase }),

  addPlayer: (player) => {
    const players = get().players;
    if (players.find((p) => p.id === player.id)) return;
    set({ players: [...players, player] });
  },

  removePlayer: (id) => {
    set({ players: get().players.filter((p) => p.id !== id) });
  },

  updatePlayerConnection: (id, connected) => {
    set({
      players: get().players.map((p) =>
        p.id === id ? { ...p, isConnected: connected } : p,
      ),
    });
  },

  startGame: () => {
    const { players, settings } = get();
    const rounds: RoundData[] = [];
    for (let i = 0; i < settings.rounds; i++) {
      const authorIndex = i % players.length;
      const author = players[authorIndex];
      if (!author) continue;
      rounds.push({
        number: i + 1,
        authorId: author.id,
        prompt: { id: "", text: "", category: "everyday" },
        submissions: [],
        winnerId: null,
      });
    }
    set({
      phase: "author_selection",
      currentRound: 1,
      rounds,
      players: players.map((p) => ({ ...p, score: 0 })),
      revealIndex: -1,
    });
  },

  selectPrompt: (prompt) => {
    const { rounds, currentRound } = get();
    set({
      rounds: rounds.map((r) =>
        r.number === currentRound ? { ...r, prompt } : r,
      ),
      phase: "prompt_reveal",
    });
  },

  addSubmission: (playerId, text) => {
    const { rounds, currentRound } = get();
    set({
      rounds: rounds.map((r) => {
        if (r.number !== currentRound) return r;
        if (r.submissions.find((s) => s.playerId === playerId)) return r;
        return {
          ...r,
          submissions: [...r.submissions, { playerId, text, votes: 0, voters: [] }],
        };
      }),
    });
  },

  addVote: (voterId, submissionPlayerId) => {
    const { rounds, currentRound } = get();
    set({
      rounds: rounds.map((r) => {
        if (r.number !== currentRound) return r;
        return {
          ...r,
          submissions: r.submissions.map((s) => {
            if (s.playerId !== submissionPlayerId) return s;
            if (s.voters.includes(voterId)) return s;
            return { ...s, votes: s.votes + 1, voters: [...s.voters, voterId] };
          }),
        };
      }),
    });
  },

  setRevealIndex: (index) => set({ revealIndex: index }),

  advanceToNextRound: () => {
    const { currentRound, settings } = get();
    if (currentRound >= settings.rounds) {
      set({ phase: "final_results" });
    } else {
      set({
        currentRound: currentRound + 1,
        phase: "author_selection",
        revealIndex: -1,
      });
    }
  },

  calculateRoundResults: () => {
    const { rounds, currentRound, players } = get();
    const round = rounds.find((r) => r.number === currentRound);
    if (!round) return;

    let maxVotes = 0;
    let winnerId: string | null = null;
    for (const sub of round.submissions) {
      if (sub.votes > maxVotes) {
        maxVotes = sub.votes;
        winnerId = sub.playerId;
      }
    }

    const updatedPlayers = players.map((p) => {
      const sub = round.submissions.find((s) => s.playerId === p.id);
      return sub ? { ...p, score: p.score + sub.votes } : p;
    });

    set({
      rounds: rounds.map((r) =>
        r.number === currentRound ? { ...r, winnerId } : r,
      ),
      players: updatedPlayers,
      phase: "round_results",
    });
  },

  isHost: () => get().playerId === get().hostId,
  isAuthor: () => {
    const round = get().currentRoundData();
    return round ? round.authorId === get().playerId : false;
  },
  currentRoundData: () => get().rounds.find((r) => r.number === get().currentRound),
  getAuthor: () => {
    const round = get().currentRoundData();
    if (!round) return undefined;
    return get().players.find((p) => p.id === round.authorId);
  },
  getPlayer: (id) => get().players.find((p) => p.id === id),
  getMySubmission: () => {
    const round = get().currentRoundData();
    if (!round) return undefined;
    return round.submissions.find((s) => s.playerId === get().playerId);
  },
  hasVoted: () => {
    const round = get().currentRoundData();
    if (!round) return false;
    return round.submissions.some((s) => s.voters.includes(get().playerId));
  },
  sortedPlayers: () => [...get().players].sort((a, b) => b.score - a.score),

  reset: () => set({ ...initialState, playerId: get().playerId, playerName: get().playerName }),
}));
