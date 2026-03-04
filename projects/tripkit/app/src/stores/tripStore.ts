import { create } from "zustand";
import type { Trip, TripMember } from "@/types/trip";

type TabId = "itinerary" | "votes" | "tasks" | "expenses";

interface TripState {
  currentTrip: Trip | null;
  members: TripMember[];
  activeTab: TabId;
  setCurrentTrip: (trip: Trip | null) => void;
  setMembers: (members: TripMember[]) => void;
  setActiveTab: (tab: TabId) => void;
}

export const useTripStore = create<TripState>((set) => ({
  currentTrip: null,
  members: [],
  activeTab: "itinerary",
  setCurrentTrip: (trip) => set({ currentTrip: trip }),
  setMembers: (members) => set({ members }),
  setActiveTab: (activeTab) => set({ activeTab }),
}));
