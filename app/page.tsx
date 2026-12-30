import { Suspense } from "react";
import { Section } from "@/components/ui/section";
import { CityStatus } from "@/components/sections/city-status";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { JobTicker } from "@/components/sections/job-ticker";
import { JoinSteps } from "@/components/sections/join-steps";
import { Gallery } from "@/components/sections/gallery";
import { CommunityCta } from "@/components/sections/community-cta";

export default function Home() {
  return (
    <>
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
