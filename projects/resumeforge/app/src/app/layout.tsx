import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CookieConsent from "@/components/CookieConsent";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ResumeForge — Tailor Your Resume to Any Job in 60 Seconds",
    template: "%s | ResumeForge",
  },
  description:
    "Upload your resume, paste a job description, and get a perfectly tailored resume with ATS keyword matching and a visual match score. Free to try, no signup required.",
  openGraph: {
    title: "ResumeForge — Tailor Your Resume to Any Job in 60 Seconds",
    description:
      "AI-powered resume tailoring with ATS match scoring. Get more interviews by matching your resume to every job description.",
    type: "website",
    siteName: "ResumeForge",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
        <Toaster position="bottom-right" />
        <DevToolsPanel />
      </body>
    </html>
  );
}
