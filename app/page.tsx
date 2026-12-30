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
      <About />
      <JobTicker />
      <JoinSteps />
      <Gallery />
      <CommunityCta />
    </>
  );
}
