import type { Metadata } from "next";
import { Geist_Mono, Oxanium } from "next/font/google";
import { QueryProvider } from "@/shared/api/query-provider";
import { links } from "@/shared/links";
import { JsonLd } from "@/shared/seo/json-ld";
import { openGraph, site } from "@/shared/seo/site";
import { ThemeProvider } from "@/shared/theme/theme-provider";
import { Toaster } from "@/shared/ui/toast";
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
  metadataBase: new URL(site.url),
  applicationName: site.name,
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph,
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${oxanium.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@type": "WebApplication",
            name: site.name,
            url: site.url,
            description: site.description,
            applicationCategory: "GameApplication",
            operatingSystem: "Web",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: {
              "@type": "Organization",
              name: site.name,
              url: site.url,
              sameAs: [links.github, links.linkedin, links.discord],
            },
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <QueryProvider>{children}</QueryProvider>
        </ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
