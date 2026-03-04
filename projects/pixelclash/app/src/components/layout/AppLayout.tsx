import { type ReactNode } from "react";
import { Header } from "./Header";
import { MobileNav } from "./MobileNav";
import { Footer } from "./Footer";
import { CookieConsent } from "@/components/ui/CookieConsent";

interface AppLayoutProps {
  children: ReactNode;
  hideFooter?: boolean;
  hideNav?: boolean;
}

export function AppLayout({
  children,
  hideFooter = false,
  hideNav = false,
}: AppLayoutProps) {
  return (
    <div className="min-h-full flex flex-col bg-void">
      {!hideNav && <Header />}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>
      {!hideFooter && <Footer />}
      {!hideNav && <MobileNav />}
      <CookieConsent />
    </div>
  );
}
