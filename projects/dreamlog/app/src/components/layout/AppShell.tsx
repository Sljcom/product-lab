import { Outlet } from "react-router-dom";
import { BottomNav } from "./BottomNav";

export function AppShell() {
  return (
    <div className="relative mx-auto min-h-dvh max-w-lg bg-night">
      <main className="px-4 pb-24 pt-2">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
