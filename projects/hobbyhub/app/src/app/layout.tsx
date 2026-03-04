import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { DevToolsPanel } from '@/components/DevToolsPanel';
import { Footer } from "@/components/layout/Footer";
import { CookieConsent } from "@/components/CookieConsent";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "HobbyHub — Free Platform for Hobby Groups",
    template: "%s | HobbyHub",
  },
  description:
    "Organize your hobby group for free. Create recurring events, manage RSVPs, and grow your community — whether it's pickleball, book clubs, running groups, or board game nights.",
  openGraph: {
    title: "HobbyHub — Free Platform for Hobby Groups",
    description:
      "Organize your hobby group for free. Recurring events, RSVPs, member management, and more.",
    type: "website",
    siteName: "HobbyHub",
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
        <Providers>
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <CookieConsent />
        </Providers>
        <DevToolsPanel />
      </body>
    </html>
  );
}
