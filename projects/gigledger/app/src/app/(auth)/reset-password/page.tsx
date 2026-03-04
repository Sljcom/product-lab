"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";

const schema = z.object({ email: z.string().email("Valid email required") });
type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const supabase = createClient();
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    await supabase.auth.resetPasswordForEmail(data.email, {
      redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/reset-password/confirm`,
    });
    setSent(true);
  };

  if (sent) {
    return (
      <div className="bg-white rounded-2xl shadow-card p-6 text-center">
        <CheckCircle size={40} className="text-sage mx-auto mb-4" />
        <h1 className="text-lg font-bold text-gray-900 mb-2">Check your email</h1>
        <p className="text-sm text-gray-500">We sent a password reset link to your email. Check your inbox.</p>
        <Link href="/login" className="inline-block mt-5 text-sm text-sage font-medium hover:underline">Back to sign in</Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-card p-6">
      <h1 className="text-xl font-bold text-gray-900 mb-1">Reset password</h1>
      <p className="text-sm text-gray-500 mb-6">Enter your email and we&apos;ll send a reset link.</p>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <Input label="Email" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <Button type="submit" loading={isSubmitting} className="w-full">Send reset link</Button>
      </form>
      <p className="text-center text-sm text-gray-500 mt-5">
        <Link href="/login" className="text-sage font-medium hover:underline">Back to sign in</Link>
      </p>
    </div>
  );
}
