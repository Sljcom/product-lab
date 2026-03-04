import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";
import CookieConsent from "./CookieConsent";

function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <main className="flex-1 pb-20 max-w-lg mx-auto w-full">
        <Outlet />
      </main>
      <BottomNav />
      <CookieConsent />
    </div>
  );
}

export default Layout;
