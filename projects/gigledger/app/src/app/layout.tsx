import type { Metadata } from "next";
import "./globals.css";
import { ToastContainer } from "@/components/ui/Toast";
import { CookieConsent } from "@/components/ui/CookieConsent";
import { DevToolsPanel } from '@/components/DevToolsPanel';
import { QueryProvider } from "./QueryProvider";

export const metadata: Metadata = {
  title: {
    default: "GigLedger — Your income, clearly.",
    template: "%s | GigLedger",
  },
  description:
    "The clean, gig-worker-first income tracker. Multi-source earnings, quarterly tax estimates, mileage logging, and expense categorization — simpler than QuickBooks, smarter than a spreadsheet.",
  keywords: ["gig worker", "income tracker", "self-employment taxes", "1099", "freelance finance"],
  openGraph: {
    title: "GigLedger — Your income, clearly.",
    description: "Track gig income, estimate quarterly taxes, log mileage — all in one clean app.",
    type: "website",
    siteName: "GigLedger",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <QueryProvider>
          {children}
          <ToastContainer />
          <CookieConsent />
        </QueryProvider>
        <DevToolsPanel />
      </body>
    </html>
  );
}
