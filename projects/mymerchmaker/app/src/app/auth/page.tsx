import type { Metadata } from "next";
import { AuthForm } from "@/features/auth/AuthForm";
import { AuthIllustration } from "@/components/illustrations/AuthIllustration";
import { MerchMakerLogo } from "@/components/MerchMakerLogo";
import { APP_NAME } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in or create an account to save designs and track orders.",
};

export default function AuthPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* Left: Brand panel (hidden on mobile) */}
      <div className="hidden w-1/2 flex-col items-center justify-center bg-gradient-to-br from-brand-50 via-white to-accent-50 px-12 lg:flex dark:from-brand-950/40 dark:via-gray-950 dark:to-accent-950/40">
        <AuthIllustration className="w-full max-w-sm" />
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-2">
            <MerchMakerLogo size={28} />
            <span className="text-xl font-bold text-gray-900 dark:text-gray-100">{APP_NAME}</span>
          </div>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
            Upload a photo, describe a design, or pick a style — our AI creates
            it, and we print it on your favorite products.
          </p>
          <div className="mx-auto mt-6 flex max-w-xs justify-center gap-6 text-center text-xs text-gray-400">
            <div>
              <p className="text-lg font-bold text-brand-600">6+</p>
              <p>Product types</p>
            </div>
            <div>
              <p className="text-lg font-bold text-accent-600">6</p>
              <p>AI styles</p>
            </div>
            <div>
              <p className="text-lg font-bold text-green-600">0</p>
              <p>Minimum order</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Auth form */}
      <div className="flex w-full items-center justify-center px-4 py-16 lg:w-1/2">
        <AuthForm />
      </div>
    </div>
  );
}
