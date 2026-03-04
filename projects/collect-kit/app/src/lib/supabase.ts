import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

export const supabase = createClient(
  supabaseUrl || "http://localhost:54321",
  supabaseAnonKey || "demo-key",
);
