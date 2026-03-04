import { useState } from "react";
import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { useUiStore } from "@/stores/ui-store";
import { useAuthStore } from "@/stores/auth-store";
import { signIn, signUp, signInWithGoogle } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/supabase";

type AuthTab = "signin" | "signup";

function AuthModal() {
  const { activeModal, closeModal, addToast } = useUiStore();
  const { setUser } = useAuthStore();
  const [tab, setTab] = useState<AuthTab>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isOpen = activeModal === "auth";

  async function handleSubmit() {
    if (!isSupabaseConfigured()) {
      addToast("Auth requires Supabase configuration. See .env.example.", "info");
      return;
    }

    const trimmedEmail = email.trim();
    const trimmedName = displayName.trim();

    if (!trimmedEmail || !password) {
      setError("Email and password are required");
      return;
    }
    if (tab === "signup" && !trimmedName) {
      setError("Display name is required");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setIsSubmitting(true);
    setError("");

    if (tab === "signin") {
      const result = await signIn(trimmedEmail, password);
      if (result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }
      if (result.user) {
        setUser(result.user);
        addToast("Welcome back!", "success");
        handleClose();
      }
    } else {
      const result = await signUp(trimmedEmail, password, trimmedName);
      if (result.error) {
        setError(result.error);
        setIsSubmitting(false);
        return;
      }
      if (result.user) {
        setUser(result.user);
        addToast("Account created! Welcome to BeatDrop.", "success");
        handleClose();
      }
    }
    setIsSubmitting(false);
  }

  async function handleGoogleAuth() {
    if (!isSupabaseConfigured()) {
      addToast("Google auth requires Supabase configuration. See .env.example.", "info");
      return;
    }
    const result = await signInWithGoogle();
    if (result.error) {
      setError(result.error);
    }
  }

  function handleClose() {
    closeModal();
    setError("");
    setEmail("");
    setPassword("");
    setDisplayName("");
  }

  return (
    <Modal
      open={isOpen}
      onClose={handleClose}
      title={tab === "signin" ? "Sign In" : "Create Account"}
      size="sm"
    >
      <div className="flex flex-col gap-4">
        {/* Tab toggle */}
        <div className="flex rounded-[var(--radius-md)] bg-bg-elevated p-0.5">
          <button
            onClick={() => { setTab("signin"); setError(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-[var(--radius-sm)] transition-colors ${
              tab === "signin" ? "bg-violet text-white" : "text-text-muted"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setTab("signup"); setError(""); }}
            className={`flex-1 py-2 text-sm font-medium rounded-[var(--radius-sm)] transition-colors ${
              tab === "signup" ? "bg-violet text-white" : "text-text-muted"
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <p className="text-sm text-error bg-error/10 rounded-[var(--radius-sm)] px-3 py-2">
            {error}
          </p>
        )}

        {tab === "signup" && (
          <Input
            id="display-name"
            label="Display name"
            placeholder="DJ Awesome"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            disabled={isSubmitting}
          />
        )}

        <Input
          id="email"
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isSubmitting}
        />

        <Input
          id="password"
          label="Password"
          type="password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isSubmitting}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSubmit();
          }}
        />

        <Button onClick={handleSubmit} className="w-full" disabled={isSubmitting}>
          {isSubmitting
            ? "Loading..."
            : tab === "signin"
              ? "Sign In"
              : "Create Account"}
        </Button>

        <div className="relative flex items-center gap-3">
          <div className="flex-1 border-t border-border" />
          <span className="text-xs text-text-muted">or</span>
          <div className="flex-1 border-t border-border" />
        </div>

        <Button
          variant="secondary"
          className="w-full"
          onClick={handleGoogleAuth}
          disabled={isSubmitting}
        >
          <svg className="size-4" viewBox="0 0 24 24">
            <path
              fill="currentColor"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            />
            <path
              fill="currentColor"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="currentColor"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            />
            <path
              fill="currentColor"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            />
          </svg>
          Continue with Google
        </Button>

        <p className="text-xs text-text-muted text-center">
          By continuing, you agree to our{" "}
          <a href="/terms" className="text-violet hover:underline">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy" className="text-violet hover:underline">
            Privacy Policy
          </a>
          .
        </p>
      </div>
    </Modal>
  );
}

export default AuthModal;
