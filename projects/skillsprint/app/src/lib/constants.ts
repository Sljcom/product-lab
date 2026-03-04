export const ROUTES = {
  home: "/",
  login: "/login",
  signup: "/signup",
  authCallback: "/auth/callback",
  dashboard: "/dashboard",
  catalog: "/sprints",
  sprintDetail: "/sprints/:id",
  learn: "/learn/:sprintId",
  sessionComplete: "/learn/:sprintId/complete",
  sprintComplete: "/sprints/:id/complete",
  progress: "/progress",
  settings: "/settings",
  pricing: "/pricing",
  privacy: "/privacy",
  terms: "/terms",
} as const;

export const SESSION_CARD_COUNT = 8;
export const REVIEW_RATIO = 0.4;
export const QUIZ_INTERVAL = 3;

export const STREAK_FREEZE_FREE_PER_WEEK = 0;
export const STREAK_FREEZE_PRO_PER_WEEK = 1;

export const MAX_FREE_ACTIVE_SPRINTS = 3;
