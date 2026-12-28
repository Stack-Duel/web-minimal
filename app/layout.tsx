import type { Metadata } from "next";
import { Geist_Mono, Oxanium } from "next/font/google";
import { QueryProvider } from "@/shared/api/query-provider";
import { ThemeScript } from "@/shared/theme/theme-script";
import "./globals.css";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Stack Duel - Real-Time Coding Duels",
    template: "%s | Stack Duel",
  },
  description:
    "Stack Duel is an online competitive coding platform. Battle other developers head-to-head or solo, get instant results, and track your progress.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${oxanium.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <ThemeScript />
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
