import type { Metadata } from "next";
import { Fraunces, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { CookieConsent } from "@/components/gdpr/CookieConsent";
import { DevToolsPanel } from "@/components/DevToolsPanel";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600"],
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: {
    default: "PrintParty — Beautiful Printables in Seconds",
    template: "%s | PrintParty",
  },
  description:
    "Generate themed bingo cards, word searches, and party printables instantly. Perfect for teachers, parents, and party planners.",
  keywords: [
    "printable bingo cards",
    "word search generator",
    "party printables",
    "classroom activities",
    "free printables",
  ],
  openGraph: {
    title: "PrintParty — Beautiful Printables in Seconds",
    description:
      "Generate themed bingo cards, word searches, and party printables instantly.",
    url: "https://printparty.app",
    siteName: "PrintParty",
    type: "website",
  },
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <CookieConsent />
        <DevToolsPanel />
      </body>
    </html>
  );
}
