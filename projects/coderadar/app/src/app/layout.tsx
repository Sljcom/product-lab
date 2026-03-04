import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["700"],
});

export const metadata: Metadata = {
  title: {
    default: "CodeRadar — Credit Score for Your Codebase",
    template: "%s | CodeRadar",
  },
  description:
    "CodeRadar scans your GitHub repository and translates code health into plain English. Security, dependencies, maintainability — no technical knowledge required.",
  openGraph: {
    title: "CodeRadar — Credit Score for Your Codebase",
    description:
      "Scan your GitHub repo and get a plain-English health report. Security grades, dependency freshness, and a Ship Confidence Score.",
    siteName: "CodeRadar",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
