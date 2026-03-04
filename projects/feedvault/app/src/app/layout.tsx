import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Toaster } from "sonner";
import { QueryProvider } from "@/providers/QueryProvider";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "FeedVault — Privacy-First RSS, Bookmarks & Read Later",
    template: "%s | FeedVault",
  },
  description:
    "Your personal content hub. Combine RSS feeds, bookmarks, and read-later into one clean app. No tracking, no ads, no data selling.",
  openGraph: {
    title: "FeedVault — Privacy-First Content Hub",
    description:
      "RSS feeds, bookmarks, and read-later in one clean app. No tracking, no ads, no data selling.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sourceSerif.variable}`}>
      <body className="font-sans antialiased bg-white text-gray-900">
        <QueryProvider>{children}</QueryProvider>
        <Toaster position="bottom-right" richColors />
        <DevToolsPanel />
      </body>
    </html>
  );
}
