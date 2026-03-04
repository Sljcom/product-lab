import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CollectKitLogo } from "@/components/illustrations/CollectKitLogo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { DEMO_MODE, supabase } from "@/lib/supabase";
import { DEMO_PROFILE } from "@/lib/demo-data";
import { useAuthStore } from "@/stores/useAuthStore";

const signupSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(24, "Username can be at most 24 characters")
    .regex(/^[a-z0-9_]+$/, "Only lowercase letters, numbers, and underscores"),
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignupForm = z.infer<typeof signupSchema>;

export function SignupPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupForm) => {
    setError(null);

    if (DEMO_MODE) {
      login({ ...DEMO_PROFILE, username: data.username });
      navigate("/dashboard");
      return;
    }

    const { error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: { data: { username: data.username } },
    });

    if (authError) {
      setError(authError.message);
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <Link to="/" aria-label="CollectKit home">
            <CollectKitLogo className="mx-auto h-10" />
          </Link>
          <h1 className="mt-6 font-heading text-2xl font-bold text-ivory">Create your account</h1>
          <p className="mt-2 text-sm text-ash">Start tracking your collection for free</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Username"
            autoComplete="username"
            placeholder="your_handle"
            error={errors.username?.message}
            {...register("username")}
          />
          <Input
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />
          <Input
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="Min. 8 characters"
            error={errors.password?.message}
            {...register("password")}
          />

          {error && (
            <p className="rounded-lg bg-rose-dim p-3 text-sm text-rose">{error}</p>
          )}

          <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
            Create Account
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-graphite">
          By signing up, you agree to our{" "}
          <Link to="/privacy" className="text-ash hover:text-ivory hover:underline">
            Privacy Policy
          </Link>
          . You must be 13+ to use CollectKit.
        </p>

        <p className="mt-4 text-center text-sm text-ash">
          Already have an account?{" "}
          <Link to="/login" className="text-amber hover:underline">
            Sign in
          </Link>
        </p>

        {DEMO_MODE && (
          <p className="mt-4 rounded-lg border border-amber/20 bg-amber-dim p-3 text-center text-xs text-amber">
            Demo mode active. No real account will be created.
          </p>
        )}
      </div>
    </div>
  );
}
