export interface Proposal {
  id: string;
  trip_id: string;
  name: string;
  description: string;
  location: string;
  category: string;
  created_by: string;
  created_at: string;
  status: "proposed" | "approved" | "rejected";
  votes?: Vote[];
  vote_count?: { up: number; down: number };
}

export interface Vote {
  id: string;
  proposal_id: string;
  user_id: string;
  value: "up" | "down";
  created_at: string;
}

export interface CreateProposalInput {
  trip_id: string;
  name: string;
  description?: string;
  location?: string;
  category?: string;
}
