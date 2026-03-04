import { Outlet } from "react-router-dom";
import Header from "./Header";
import MobileNav from "./MobileNav";
import Footer from "./Footer";
import CookieConsent from "./CookieConsent";
import ToastContainer from "./ToastContainer";
import DevToolsPanel from "./DevToolsPanel";
import { useIsMobile } from "@/hooks/use-media-query";

function AppLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="flex min-h-screen flex-col bg-bg-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-[var(--radius-md)] focus:bg-violet focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main-content" className={`flex-1 ${isMobile ? "pb-16" : ""}`}>
        <Outlet />
      </main>
      {!isMobile && <Footer />}
      {isMobile && <MobileNav />}
      <CookieConsent />
      <ToastContainer />
      <DevToolsPanel />
    </div>
  );
}

export default AppLayout;
