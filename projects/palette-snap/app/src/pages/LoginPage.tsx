import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Logo } from "@/components/Logo";
import { useAuth } from "@/features/auth/AuthProvider";

const schema = z.object({
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type FormData = z.infer<typeof schema>;

export function LoginPage() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setServerError(null);
    const { error } = await signIn(data.email, data.password);
    if (error) {
      setServerError(error);
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign in — PaletteSnap</title>
      </Helmet>

      <div className="flex min-h-screen items-center justify-center bg-canvas px-4">
        <div className="w-full max-w-sm">
          <div className="mb-8 text-center">
            <Link to="/" className="inline-block mb-6">
              <Logo className="text-2xl h-9 justify-center" />
            </Link>
            <h1 className="font-serif text-2xl text-obsidian">Welcome back</h1>
            <p className="mt-1 text-sm text-ash">Sign in to access your saved brand kits</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="rounded-2xl border border-fog bg-white p-6 shadow-sm space-y-4">
            {serverError && (
              <div className="rounded-xl border border-coral-500/20 bg-coral-50 p-3 text-sm text-coral-600">
                {serverError}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-sm font-medium text-obsidian">Email</label>
              <input
                type="email"
                {...register("email")}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-fog bg-canvas px-4 py-3 text-obsidian placeholder:text-ash/60 focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200 transition-all"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-coral-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-obsidian">Password</label>
              <input
                type="password"
                {...register("password")}
                placeholder="••••••••"
                className="w-full rounded-xl border border-fog bg-canvas px-4 py-3 text-obsidian placeholder:text-ash/60 focus:border-plum-400 focus:outline-none focus:ring-2 focus:ring-plum-200 transition-all"
              />
              {errors.password && (
                <p className="mt-1 text-xs text-coral-500">{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-plum-800 py-3 text-sm font-medium text-white hover:bg-plum-700 transition-colors disabled:opacity-60"
            >
              {isSubmitting ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-4 text-center text-sm text-ash">
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium text-plum-700 hover:text-plum-900 hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </>
  );
}
