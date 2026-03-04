import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-xl font-bold text-amber-700">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-lg">&#x2B22;</span>
            NestCircle
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
