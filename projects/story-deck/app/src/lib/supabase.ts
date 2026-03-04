import { createClient } from "@supabase/supabase-js";

const DEMO_MODE = import.meta.env.VITE_DEMO_MODE === "true";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL ||
  (DEMO_MODE ? "http://localhost:54321" : "");

const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  (DEMO_MODE
    ? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRFA0NiK7T9fuKy3OFpxGFJnMbBFQX9jZWifbzNcSAI"
    : "");

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
export { DEMO_MODE };
