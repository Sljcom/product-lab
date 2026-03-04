"use client";

import { useState } from "react";
import { Github, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";

export function LoginForm() {
  const [loading, setLoading] = useState(false);

  async function handleGitHubLogin() {
    setLoading(true);
    const supabase = createClient();

    await supabase.auth.signInWithOAuth({
      provider: "github",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        scopes: "repo read:user",
      },
    });
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-surface-800">
      <Button
        onClick={handleGitHubLogin}
        disabled={loading}
        className="w-full gap-2"
        size="lg"
      >
        {loading ? (
          <Loader2 size={18} className="animate-spin" />
        ) : (
          <Github size={18} />
        )}
        Continue with GitHub
      </Button>
    </div>
  );
}
