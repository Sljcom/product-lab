import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { signUpSchema, type SignUpInput } from "@/schemas/authSchema";
import PageContainer from "@/components/layout/PageContainer";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

function SignUpPage() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
  });

  async function onSubmit(data: SignUpInput) {
    setError(null);
    const { error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { display_name: data.displayName },
      },
    });
    if (authError) {
      setError(authError.message);
      return;
    }
    navigate("/");
  }

  return (
    <PageContainer narrow>
      <div className="flex flex-col items-center">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">Create Account</h1>
        <p className="mb-8 text-slate-500">
          Save your game history and track stats across game nights
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full space-y-4"
          noValidate
        >
          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <Input
            label="Display Name"
            type="text"
            placeholder="Your game night name"
            error={errors.displayName?.message}
            {...register("displayName")}
          />

          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            error={errors.email?.message}
            {...register("email")}
          />

          <Input
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            error={errors.password?.message}
            {...register("password")}
          />

          <Input
            label="Confirm Password"
            type="password"
            placeholder="Repeat your password"
            error={errors.confirmPassword?.message}
            {...register("confirmPassword")}
          />

          <Button
            type="submit"
            fullWidth
            disabled={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        <p className="mt-6 text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/signin" className="font-medium text-indigo-500 hover:text-indigo-600">
            Sign In
          </Link>
        </p>
      </div>
    </PageContainer>
  );
}

export default SignUpPage;
