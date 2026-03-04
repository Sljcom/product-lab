import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import NowPlayingBar from "@/components/mixer/NowPlayingBar";
import SessionCompleteCelebration from "@/components/timer/SessionCompleteCelebration";
import PWAPrompt from "@/components/ui/PWAPrompt";
import ToastContainer from "@/components/ui/ToastContainer";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import { useSessionTimer } from "@/hooks/useSessionTimer";
import { useMediaSession } from "@/hooks/useMediaSession";
import type { ThemeMode } from "@/types";

interface LayoutProps {
  themeMode: ThemeMode;
  onToggleTheme: () => void;
}

function AnimatedOutlet() {
  const location = useLocation();
  const outlet = useOutlet();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, ease: "easeInOut" }}
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  );
}

function Layout({ themeMode, onToggleTheme }: LayoutProps) {
  useSessionTimer();
  useMediaSession();

  return (
    <div className="flex min-h-screen flex-col bg-cream text-text-primary dark:bg-[#141418] dark:text-[#EDEDEF]">
      <a href="#main-content" className="skip-to-content">
        Skip to content
      </a>
      <Header themeMode={themeMode} onToggleTheme={onToggleTheme} />
      <main id="main-content" className="flex-1">
        <AnimatedOutlet />
      </main>
      <Footer />
      <NowPlayingBar />
      <SessionCompleteCelebration />
      <ToastContainer />
      <PWAPrompt />
      <DevToolsPanel />
    </div>
  );
}

export default Layout;
