export const MAX_PLAYERS_FREE = 4;
export const MAX_PLAYERS_PREMIUM = 12;
export const ROOM_EXPIRY_HOURS = 4;
export const MAX_GAME_NAME_LENGTH = 50;
export const MAX_PLAYER_NAME_LENGTH = 20;
export const MAX_CATEGORIES = 10;
export const MAX_CATEGORY_NAME_LENGTH = 30;

export const PLAYER_COLORS = [
  "#6366f1", // indigo
  "#ef4444", // red
  "#10b981", // emerald
  "#f59e0b", // amber
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#f97316", // orange
  "#84cc16", // lime
  "#14b8a6", // teal
  "#a855f7", // purple
  "#e11d48", // rose
] as const;

export const SCORING_FORMAT_LABELS: Record<string, string> = {
  points_up: "Points (higher wins)",
  points_down: "Points (lower wins)",
  rounds: "Round-based",
  categories: "Category scoring",
};

export const POINT_INCREMENT_OPTIONS = [1, 5, 10, 25, 50, 100] as const;

export const ROUTES = {
  home: "/",
  create: "/create",
  join: "/join",
  joinWithCode: "/join/:code",
  roomLobby: "/room/:code/lobby",
  room: "/room/:code",
  roomResults: "/room/:code/results",
  signIn: "/signin",
  signUp: "/signup",
  games: "/games",
  gameDetail: "/games/:id",
  stats: "/stats",
  privacy: "/privacy",
  settings: "/settings",
} as const;
