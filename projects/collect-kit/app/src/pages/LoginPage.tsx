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

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setError(null);

    if (DEMO_MODE) {
      login(DEMO_PROFILE);
      navigate("/dashboard");
      return;
    }

    const { error: authError } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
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
          <h1 className="mt-6 font-heading text-2xl font-bold text-ivory">Welcome back</h1>
          <p className="mt-2 text-sm text-ash">Sign in to your collection</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            autoComplete="current-password"
            placeholder="Min. 8 characters"
            error={errors.password?.message}
            {...register("password")}
          />

          {error && (
            <p className="rounded-lg bg-rose-dim p-3 text-sm text-rose">{error}</p>
          )}

          <Button type="submit" loading={isSubmitting} className="w-full" size="lg">
            Sign In
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-ash">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-amber hover:underline">
            Sign up free
          </Link>
        </p>

        {DEMO_MODE && (
          <p className="mt-4 rounded-lg border border-amber/20 bg-amber-dim p-3 text-center text-xs text-amber">
            Demo mode active. Any credentials will work.
          </p>
        )}
      </div>
    </div>
  );
}
