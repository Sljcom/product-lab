import type { Database } from "./database";

export type Booking = Database["public"]["Tables"]["bookings"]["Row"];
export type BookingInsert = Database["public"]["Tables"]["bookings"]["Insert"];
export type BookingUpdate = Database["public"]["Tables"]["bookings"]["Update"];
export type VisitReport = Database["public"]["Tables"]["visit_reports"]["Row"];
export type BookingRequest = Database["public"]["Tables"]["booking_requests"]["Row"];

export const SERVICE_TYPES = ["walk", "drop-in", "overnight", "daycare"] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const SERVICE_LABELS: Record<ServiceType, string> = {
  walk: "Dog Walk",
  "drop-in": "Drop-In Visit",
  overnight: "Overnight Stay",
  daycare: "Doggy Daycare",
};

export interface BookingWithClient extends Booking {
  client: { id: string; name: string; email: string | null };
  visit_report: VisitReport | null;
}
