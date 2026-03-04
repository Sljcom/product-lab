import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";
import TypeTownLogo from "@/components/icons/TypeTownLogo";

function SignupPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("Account creation requires Supabase setup. Run 'supabase start' first.");
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-sm px-4 py-16"
    >
      <div className="mb-8 text-center">
        <TypeTownLogo className="mx-auto mb-6 h-8" />
        <h1 className="font-heading text-2xl font-bold text-brand-text">
          Create your account
        </h1>
        <p className="mt-1 text-brand-text-secondary">
          Save your stats and race history
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Username"
            value={username}
            onChange={setUsername}
            placeholder="FastFingers42"
            maxLength={20}
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
          />
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="At least 8 characters"
          />

          {error && (
            <p className="text-sm text-brand-error">{error}</p>
          )}

          <Button type="submit" className="w-full">
            Create account
          </Button>

          <p className="text-xs text-brand-text-muted">
            No spam. No credit card. Cancel anytime.
          </p>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-brand-border" />
          <span className="text-xs text-brand-text-muted">or</span>
          <div className="h-px flex-1 bg-brand-border" />
        </div>

        <Button variant="secondary" className="w-full" onClick={() => setError("Google OAuth requires Supabase setup.")}>
          Continue with Google
        </Button>
      </Card>

      <p className="mt-6 text-center text-sm text-brand-text-secondary">
        Already have an account?{" "}
        <Link to="/auth/login" className="text-brand-accent hover:underline">
          Log in
        </Link>
      </p>
    </motion.div>
  );
}

export default SignupPage;
