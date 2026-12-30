import type { Metadata, Viewport } from "next";
import { Anton, Barlow } from "next/font/google";
import { Intro, IntroScript } from "@/components/effects/intro";
import { Effects } from "@/components/effects/pointer-effects";
import { Nav } from "@/components/layout/dock-nav";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "600"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.name,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#090909" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <IntroScript />
      </head>
      <body>
        <Intro />
        <a className="skip" href="#konten">Lewati ke konten</a>
        <SiteHeader />
        <Nav />
        <Effects />
        <main id="konten">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
