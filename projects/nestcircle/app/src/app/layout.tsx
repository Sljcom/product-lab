import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import CookieConsent from "@/components/shared/CookieConsent";
import { DevToolsPanel } from '@/components/DevToolsPanel';
import { ToastContainer } from "@/components/ui/Toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "NestCircle — Simple Communities for Real Groups",
    template: "%s | NestCircle",
  },
  description:
    "A simple, beautiful platform for running small hobby and interest communities. Discussions, events, and resources — free for groups under 50.",
  openGraph: {
    title: "NestCircle — Simple Communities for Real Groups",
    description:
      "A simple, beautiful platform for running small hobby and interest communities.",
    siteName: "NestCircle",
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
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <CookieConsent />
        <ToastContainer />
        <DevToolsPanel />
      </body>
    </html>
  );
}
