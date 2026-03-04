import Link from "next/link";
import { createServerSupabase } from "@/lib/supabase/server";

export default async function Header() {
  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            RF
          </div>
          <span className="text-lg font-bold text-gray-900">ResumeForge</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/tailor"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Tailor Resume
          </Link>
          <Link
            href="/pricing"
            className="text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Pricing
          </Link>
          {user ? (
            <Link
              href="/dashboard"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-hover"
            >
              Sign In
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
