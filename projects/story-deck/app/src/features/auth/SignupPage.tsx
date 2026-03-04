import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckSquare } from "lucide-react";
import { supabase, DEMO_MODE } from "@/lib/supabase";
import { useAuthStore } from "@/stores/useAuthStore";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Logo from "@/components/illustrations/Logo";

const signupSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
  ageConfirm: z.boolean().refine((v) => v === true, {
    message: "You must confirm you are 18 or older",
  }),
});

type SignupForm = z.infer<typeof signupSchema>;

function SignupPage() {
  const navigate = useNavigate();
  const { setUser, setSession } = useAuthStore();
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupForm>({ resolver: zodResolver(signupSchema) });

  const onSubmit = async (data: SignupForm) => {
    setAuthError(null);
    if (DEMO_MODE) {
      setUser({ id: "demo-user", email: data.email } as Parameters<typeof setUser>[0]);
      setSession({ user: { id: "demo-user" } } as Parameters<typeof setSession>[0]);
      navigate("/stories");
      return;
    }

    const { data: authData, error } = await supabase.auth.signUp({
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
            Start your first story
          </h1>
          <p className="text-sm text-sepia mb-6 font-sans">
            Free forever. No download needed.
          </p>

          {DEMO_MODE && (
            <div className="mb-4 rounded-lg bg-amber-muted border border-amber-light px-4 py-3">
              <p className="text-xs text-amber-deep font-sans">
                <strong>Demo mode:</strong> Enter any email and password to create an account.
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
              placeholder="At least 8 characters"
              autoComplete="new-password"
              {...register("password")}
              error={errors.password?.message}
            />

            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="ageConfirm"
                {...register("ageConfirm")}
                className="mt-0.5 h-4 w-4 rounded border-aged text-amber-story focus:ring-amber-story"
              />
              <label htmlFor="ageConfirm" className="text-sm text-sepia font-sans leading-snug">
                <CheckSquare className="inline h-3.5 w-3.5 mr-1 text-amber-story" />
                I confirm I am 18 or older. StoryDeck is for parents and adults — children use the app through your account.
              </label>
            </div>
            {errors.ageConfirm && (
              <p className="text-sm text-rose font-sans">{errors.ageConfirm.message}</p>
            )}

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
              Create my account
            </Button>
          </form>

          <p className="mt-5 text-center text-sm text-sepia font-sans">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-amber-story hover:text-amber-deep font-medium"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
