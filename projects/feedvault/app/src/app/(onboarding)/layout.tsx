import type { ReactNode } from "react";
import { Logo } from "@/components/illustrations/Logo";
import Link from "next/link";

interface OnboardingLayoutProps {
  children: ReactNode;
}

export default function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex justify-center pt-10 pb-6">
        <Link href="/" aria-label="FeedVault home">
          <div className="flex flex-col items-center gap-2">
            <Logo size={36} />
            <span className="text-lg font-semibold text-gray-900">FeedVault</span>
          </div>
        </Link>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mb-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${i === 0 ? "bg-indigo-600" : "bg-gray-200"}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="mx-auto max-w-lg px-4">{children}</div>
    </div>
  );
}
