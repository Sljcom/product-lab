export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export interface Database {
  __InternalSupabase: {
    PostgrestVersion: "12";
  };
  public: {
    Tables: {
      sitters: {
        Row: {
          id: string;
          business_name: string | null;
          full_name: string;
          email: string;
          phone: string | null;
          logo_url: string | null;
          stripe_account_id: string | null;
          stripe_customer_id: string | null;
          plan: "free" | "pro";
          booking_slug: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["sitters"]["Row"], "created_at"> & { created_at?: string };
        Update: Partial<Database["public"]["Tables"]["sitters"]["Insert"]>;
      };
      clients: {
        Row: {
          id: string;
          sitter_id: string;
          name: string;
          email: string | null;
          phone: string | null;
          address: string | null;
          emergency_contact: string | null;
          billing_notes: string | null;
          key_access_notes: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["clients"]["Row"], "id" | "created_at"> & { id?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["clients"]["Insert"]>;
      };
      pets: {
        Row: {
          id: string;
          client_id: string;
          sitter_id: string;
          name: string;
          species: string;
          breed: string | null;
          birth_date: string | null;
          vet_name: string | null;
          vet_phone: string | null;
          vaccination_notes: string | null;
          feeding_schedule: string | null;
          medications: Json | null;
          behavior_notes: string | null;
          special_notes: string | null;
          photo_url: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["pets"]["Row"], "id" | "created_at"> & { id?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["pets"]["Insert"]>;
      };
      bookings: {
        Row: {
          id: string;
          sitter_id: string;
          client_id: string;
          pet_ids: string[];
          service_type: string;
          start_time: string;
          end_time: string;
          price: number;
          status: "upcoming" | "in-progress" | "completed" | "cancelled";
          recurring_rule: string | null;
          checkin_lat: number | null;
          checkin_lon: number | null;
          checkout_lat: number | null;
          checkout_lon: number | null;
          checkin_at: string | null;
          checkout_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["bookings"]["Row"], "id" | "created_at"> & { id?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["bookings"]["Insert"]>;
      };
      visit_reports: {
        Row: {
          id: string;
          booking_id: string;
          sitter_id: string;
          note: string | null;
          photo_urls: string[];
          share_token: string;
          sent_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["visit_reports"]["Row"], "id" | "share_token" | "created_at"> & { id?: string; share_token?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["visit_reports"]["Insert"]>;
      };
      invoices: {
        Row: {
          id: string;
          sitter_id: string;
          client_id: string;
          booking_ids: string[];
          line_items: Json;
          total: number;
          status: "draft" | "sent" | "paid" | "cancelled";
          stripe_payment_intent_id: string | null;
          share_token: string;
          sent_at: string | null;
          paid_at: string | null;
          due_date: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["invoices"]["Row"], "id" | "share_token" | "created_at"> & { id?: string; share_token?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["invoices"]["Insert"]>;
      };
      booking_requests: {
        Row: {
          id: string;
          sitter_id: string;
          client_name: string;
          client_email: string;
          client_phone: string | null;
          pet_name: string | null;
          service_type: string | null;
          preferred_dates: string | null;
          notes: string | null;
          status: "pending" | "accepted" | "declined";
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["booking_requests"]["Row"], "id" | "created_at"> & { id?: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["booking_requests"]["Insert"]>;
      };
    };
  };
}
