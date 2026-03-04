import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Logo } from "@/components/icons/Logo";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PageTransition } from "@/components/layout/PageTransition";
import { useAuth } from "@/hooks/useAuth";
import { LoginSchema, type LoginInput } from "@/lib/validators";
import { Mail, Lock } from "lucide-react";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(LoginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    setServerError(null);
    const { error } = await login(data);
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
            <h1 className="font-pixel text-sm text-white mt-4">LOG IN</h1>
            <p className="text-ash text-sm font-sans mt-1">
              Back for more pixel glory?
            </p>
          </div>

          <div className="bg-charcoal border border-dim rounded-xl p-6 space-y-4">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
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
                Log In
              </Button>
            </form>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-dim" />
              </div>
              <div className="relative flex justify-center">
                <span className="px-2 bg-charcoal text-fog text-xs font-sans">
                  or
                </span>
              </div>
            </div>

            <div className="text-center">
              <Link
                to="/forgot-password"
                className="text-cyan text-sm font-sans hover:underline"
              >
                Forgot password?
              </Link>
            </div>
          </div>

          <p className="text-center text-ash text-sm font-sans mt-4">
            No account?{" "}
            <Link to="/signup" className="text-cyan hover:underline">
              Sign up free
            </Link>
          </p>
        </div>
      </div>
    </PageTransition>
  );
}
