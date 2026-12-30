import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { CityStatus } from "@/components/sections/city-status";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { JobTicker } from "@/components/sections/job-ticker";
import { JoinSteps } from "@/components/sections/join-steps";
import { Gallery } from "@/components/sections/gallery";
import { CommunityCta } from "@/components/sections/community-cta";
import { pageMeta, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta("/", `${site.name} | Server Roleplay FiveM Indonesia dan Malaysia`, site.description);

// tells search and AI engines that the site, Discord and TikTok are one community
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: site.name,
      url: `${siteUrl}/`,
      logo: `${siteUrl}/images/brand-logo.png`,
      slogan: site.tagline,
      description: site.description,
      sameAs: [site.discord, site.tiktok],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: site.name,
      url: `${siteUrl}/`,
      inLanguage: "id",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      {/* the game server can be slow to answer, so the rest of the page does not wait for it */}
      <Suspense fallback={<Section id="kota" title="Kota saat ini" text="Mengambil data server..." />}>
        <CityStatus />
      </Suspense>
      <About />
      <JobTicker />
      <JoinSteps />
      <Gallery />
      <CommunityCta />
    </>
  );
}
