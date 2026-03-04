import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to ResumeForge to save your resumes and access unlimited tailorings.",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Welcome to ResumeForge</h1>
          <p className="mt-2 text-sm text-gray-600">
            Sign in to save your resumes and track your tailoring history.
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  );
}
