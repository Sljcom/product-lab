import type { Metadata } from "next";
import { DM_Serif_Display, Inter, JetBrains_Mono } from "next/font/google";
import { DevToolsPanel } from "@/components/DevToolsPanel";
import { QueryProvider } from "@/components/QueryProvider";
import "./globals.css";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "PassportForge — Digital Product Passports for Small Brands",
    template: "%s | PassportForge",
  },
  description:
    "Create EU-compliant Digital Product Passports in minutes. Simple, affordable DPP generator for artisan makers and small brands.",
  openGraph: {
    title: "PassportForge — Digital Product Passports for Small Brands",
    description:
      "Create EU-compliant Digital Product Passports in minutes. Simple, affordable DPP generator for artisan makers and small brands.",
    siteName: "PassportForge",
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
      className={`${dmSerifDisplay.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased">
        <QueryProvider>
          {children}
        </QueryProvider>
        <DevToolsPanel />
      </body>
    </html>
  );
}
