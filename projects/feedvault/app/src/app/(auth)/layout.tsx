import type { ReactNode } from "react";
import { Logo } from "@/components/illustrations/Logo";
import Link from "next/link";

interface AuthLayoutProps {
  children: ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Link href="/" aria-label="FeedVault home">
              <div className="flex flex-col items-center gap-2">
                <Logo size={40} />
                <span className="text-xl font-semibold text-gray-900">FeedVault</span>
              </div>
            </Link>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
