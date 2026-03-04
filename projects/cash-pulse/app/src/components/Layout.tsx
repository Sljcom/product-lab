import { Outlet } from "react-router-dom";
import { Navbar } from "./Navbar.tsx";
import { BottomNav } from "./BottomNav.tsx";
import { CookieConsent } from "./CookieConsent.tsx";

export function Layout() {
  return (
    <div className="flex min-h-screen bg-surface-elevated">
      <Navbar />
      <main className="flex-1 pb-20 lg:pb-0">
        <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
          <Outlet />
        </div>
      </main>
      <BottomNav />
      <CookieConsent />
    </div>
  );
}
