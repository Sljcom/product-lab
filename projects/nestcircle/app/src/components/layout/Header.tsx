"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import { Menu, X, LogOut, Settings, User as UserIcon } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import { DropdownMenu, DropdownItem } from "@/components/ui/DropdownMenu";
import type { User } from "@supabase/supabase-js";

function Header() {
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setUser(user);
      if (user) {
        supabase
          .from("profiles")
          .select("display_name, avatar_url")
          .eq("id", user.id)
          .single()
          .then(({ data }) => {
            if (data) {
              setDisplayName(data.display_name);
              setAvatarUrl(data.avatar_url);
            }
          });
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold text-amber-700">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-base">
            &#x2B22;
          </span>
          NestCircle
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {user ? (
            <>
              <Link href="/circles" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                My Circles
              </Link>
              <DropdownMenu
                trigger={
                  <button className="flex items-center gap-2 rounded-lg p-1 hover:bg-gray-100">
                    <Avatar src={avatarUrl} name={displayName || "User"} size="sm" />
                  </button>
                }
              >
                <div className="border-b border-gray-100 px-3 py-2">
                  <p className="text-sm font-medium text-gray-900">{displayName}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <DropdownItem onClick={() => router.push("/settings")}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownItem>
                <DropdownItem onClick={handleSignOut} danger>
                  <LogOut className="mr-2 h-4 w-4" />
                  Sign out
                </DropdownItem>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700"
              >
                Create Your Circle
              </Link>
            </>
          )}
        </nav>

        <button
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          {user ? (
            <div className="flex flex-col gap-2">
              <Link href="/circles" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>
                My Circles
              </Link>
              <Link href="/settings" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>
                Settings
              </Link>
              <button onClick={handleSignOut} className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50">
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100" onClick={() => setMobileOpen(false)}>
                Log in
              </Link>
              <Link href="/signup" className="rounded-lg bg-amber-600 px-3 py-2 text-center text-sm font-medium text-white hover:bg-amber-700" onClick={() => setMobileOpen(false)}>
                Create Your Circle
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

export default Header;
