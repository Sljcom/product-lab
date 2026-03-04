import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Logo } from "@/components/icons/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/layout/PageTransition";
import { useAuth } from "@/hooks/useAuth";
import { SignupSchema, type SignupInput } from "@/lib/validators";
import { Mail, Lock, User } from "lucide-react";

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupInput>({
    resolver: zodResolver(SignupSchema),
  });

  const onSubmit = async (data: SignupInput) => {
    setServerError(null);
    const { error } = await signup(data);
    if (error) {
      setServerError(error.message);
    } else {
      navigate("/");
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-void flex items-center justify-center p-4">
        <div className="w-full max-w-sm">
          <div className="flex flex-col items-center mb-8">
            <Link to="/">
              <Logo variant="full" size={40} />
            </Link>
            <h1 className="font-pixel text-sm text-white mt-4">CREATE ACCOUNT</h1>
            <p className="text-ash text-sm font-sans mt-1">
              Join the pixel art arena
            </p>
          </div>

          <div className="bg-charcoal border border-dim rounded-xl p-6 space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
              <Input
                label="Display Name"
                type="text"
                placeholder="PixelMaster"
                leftIcon={<User size={16} />}
                hint="Letters, numbers, underscores. 2-20 chars."
                error={errors.displayName?.message}
                {...register("displayName")}
              />
              <Input
                label="Email"
                type="email"
                placeholder="you@example.com"
                leftIcon={<Mail size={16} />}
                error={errors.email?.message}
                {...register("email")}
              />
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                leftIcon={<Lock size={16} />}
                hint="At least 8 characters"
                error={errors.password?.message}
                {...register("password")}
              />

              {serverError && (
                <p className="text-hot-red text-sm font-sans" role="alert">
                  {serverError}
                </p>
              )}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isSubmitting}
              >
                Create Account
              </Button>
            </form>

            <p className="text-fog text-xs font-sans text-center">
              By signing up, you agree to our{" "}
              <Link to="/terms" className="text-cyan hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link to="/privacy" className="text-cyan hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <p className="text-center text-ash text-sm font-sans mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-cyan hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
