import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import CookieConsent from "@/components/ui/CookieConsent";

function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-parchment">
      <NavBar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CookieConsent />
    </div>
  );
}

export default AppLayout;
