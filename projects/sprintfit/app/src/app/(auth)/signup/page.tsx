import { AuthForm } from "@/features/auth/auth-form";
import { Zap } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up",
};

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <Link href="/" className="mb-8 flex items-center gap-2">
        <Zap className="h-8 w-8 text-emerald-600" />
        <span className="text-2xl font-bold">SprintFit</span>
      </Link>
      <AuthForm mode="signup" />
    </div>
  );
}
