import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/illustrations/Logo";

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

function LoginPage() {
  const navigate = useNavigate();
  const { setUser, setSession } = useAuthStore();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginForm) => {
    setAuthError(null);
    if (DEMO_MODE) {
      // Demo mode: skip real auth
      setUser({ id: "demo-user", email: data.email } as Parameters<typeof setUser>[0]);
      setSession({ user: { id: "demo-user" } } as Parameters<typeof setSession>[0]);
      navigate("/stories");
      return;
    }

    const { data: authData, error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setAuthError(error.message);
      return;
    }

    if (authData.user) setUser(authData.user);
    if (authData.session) setSession(authData.session);
    navigate("/stories");
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="flex justify-center mb-8">
          <Logo className="h-10" />
        </div>

        <div className="rounded-2xl border border-aged bg-cream p-8 shadow-card">
          <h1
            className="text-2xl font-bold text-inkwell mb-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Welcome back
          </h1>
          <p className="text-sm text-sepia mb-6 font-sans">
            Sign in to continue your stories
          </p>

          {DEMO_MODE && (
            <div className="mb-4 rounded-lg bg-amber-muted border border-amber-light px-4 py-3">
              <p className="text-xs text-amber-deep font-sans">
                <strong>Demo mode:</strong> Enter any email and password to sign in.
              </p>
            </div>
          )}

          <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} className="flex flex-col gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register("email")}
              error={errors.email?.message}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Your password"
              autoComplete="current-password"
              {...register("password")}
              error={errors.password?.message}
            />

            {authError && (
              <p className="text-sm text-rose font-sans">{authError}</p>
            )}

            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={isSubmitting}
              className="w-full mt-2"
            >
              Sign in
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-sepia font-sans">
            No account?{" "}
            <Link
              to="/signup"
              className="text-amber-story hover:text-amber-deep font-medium"
            >
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
