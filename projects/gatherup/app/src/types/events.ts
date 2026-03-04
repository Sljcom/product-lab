import type { Event, Profile, Rsvp, PotluckItem, EventUpdate } from "./database";

export interface EventWithRsvpCounts extends Event {
  rsvps: Pick<Rsvp, "id" | "status">[];
}

export interface EventWithHost extends Event {
  profiles: Pick<Profile, "name" | "email" | "avatar_url">;
}

export interface EventWithDetails extends EventWithHost {
  rsvps: Rsvp[];
  potluck_items: PotluckItem[];
  event_updates: EventUpdate[];
}

export interface EventWithRelations extends Event {
  rsvps: Rsvp[];
  potluck_items: PotluckItem[];
  event_updates: EventUpdate[];
}

export interface DietarySummary {
  label: string;
  count: number;
}

export interface RsvpCounts {
  going: number;
  not_going: number;
  maybe: number;
  total: number;
}
