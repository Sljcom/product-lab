import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Providers } from "@/components/providers";
import { CookieConsent } from "@/components/cookie-consent";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SprintFit — Fitness Challenges with Friends",
    template: "%s | SprintFit",
  },
  description:
    "Turn working out into a multiplayer game. Create or join fitness challenges, compete with friends on leaderboards, earn XP, and stay motivated together.",
  openGraph: {
    title: "SprintFit — Fitness Challenges with Friends",
    description:
      "Turn working out into a multiplayer game. Create or join fitness challenges, compete with friends.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <CookieConsent />
        </Providers>
        <DevToolsPanel />
      </body>
    </html>
  );
}
