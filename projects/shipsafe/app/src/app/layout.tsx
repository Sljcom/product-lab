import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: {
    default: "ShipSafe — Security Audits for Vibe-Coded Apps",
    template: "%s | ShipSafe",
  },
  description:
    "One-click security audit for vibe-coded apps. Plain-English vulnerability reports for non-developers.",
  openGraph: {
    title: "ShipSafe — Security Audits for Vibe-Coded Apps",
    description:
      "One-click security audit for vibe-coded apps. Plain-English vulnerability reports for non-developers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-white font-sans text-gray-900 antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
        <DevToolsPanel />
      </body>
    </html>
  );
}
