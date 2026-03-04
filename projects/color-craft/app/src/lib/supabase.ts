import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const isDemoMode =
  import.meta.env.VITE_DEMO_MODE === "true" || !supabaseUrl || !supabaseAnonKey;

export const supabase = isDemoMode
  ? (null as unknown as ReturnType<typeof createClient>)
  : createClient(supabaseUrl, supabaseAnonKey);
