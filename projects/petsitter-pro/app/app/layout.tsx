import type { Metadata } from "next";
import "./globals.css";
import Providers from "./providers";
import CookieConsent from "@/components/ui/CookieConsent";
import ToastContainer from "@/components/ui/Toast";
import { DevToolsPanel } from "@/components/DevToolsPanel";

export const metadata: Metadata = {
  title: {
    default: "PetSitter Pro — Business Management for Pet Sitters",
    template: "%s | PetSitter Pro",
  },
  description:
    "The modern, mobile-first business tool for solo pet sitters and dog walkers. Client profiles, booking calendar, photo visit reports, invoicing, and payments.",
  keywords: ["pet sitter software", "dog walker app", "pet sitting business"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
          <CookieConsent />
          <ToastContainer />
        </Providers>
        <DevToolsPanel />
      </body>
    </html>
  );
}
