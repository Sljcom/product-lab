export interface ChallengeConstraints {
  allowedTracks?: number[];
  maxActiveSteps?: number;
  bpmRange?: { min: number; max: number };
  requiredKit?: string;
}

export interface Challenge {
  id: string;
  date: string;
  title: string;
  description: string;
  constraints: ChallengeConstraints;
  createdAt: string;
}

export interface ChallengeSubmission {
  id: string;
  userId: string;
  challengeId: string;
  beatId: string;
  createdAt: string;
  displayName: string;
  avatarUrl: string;
  voteCount: number;
}
