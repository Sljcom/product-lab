import type { Metadata } from "next";
import { DM_Sans, Source_Serif_4, JetBrains_Mono } from "next/font/google";
import CookieConsent from "@/components/gdpr/CookieConsent";
import { DevToolsPanel } from '@/components/DevToolsPanel';
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["400", "500", "600", "700"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  weight: ["400", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "ContractSnap — Dead-Simple Contracts for Freelancers",
    template: "%s | ContractSnap",
  },
  description:
    "Create and send professional contracts in 60 seconds. Pick a template, fill in the blanks, send for e-signature. Free for freelancers.",
  openGraph: {
    title: "ContractSnap — Dead-Simple Contracts for Freelancers",
    description:
      "Create and send professional contracts in 60 seconds. No lawyer, no jargon.",
    type: "website",
    siteName: "ContractSnap",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${sourceSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <CookieConsent />
        <DevToolsPanel />
      </body>
    </html>
  );
}
