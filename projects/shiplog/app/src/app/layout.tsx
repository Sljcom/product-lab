import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: {
    default: "ShipLog — Never write a changelog again",
    template: "%s | ShipLog",
  },
  description:
    "Auto-generate beautiful changelogs from your git commits and PRs. AI-powered release notes, hosted public pages, and embeddable widgets — all for free.",
  openGraph: {
    title: "ShipLog — Never write a changelog again",
    description:
      "Auto-generate beautiful changelogs from your git commits and PRs. Connect your repo, get a changelog in 60 seconds.",
    url: "https://shiplog.dev",
    siteName: "ShipLog",
    type: "website",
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
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <DevToolsPanel />
      </body>
    </html>
  );
}
