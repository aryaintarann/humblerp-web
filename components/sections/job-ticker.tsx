import Link from "next/link";
import { Section } from "@/components/ui/section";
import { freeJobs, whitelistJobs } from "@/lib/site";

export function JobTicker() {
  return (
    <Section
      title="Mau jadi apa di kota?"
      action={<Link className="btn" href="/pekerjaan">Lihat semua pekerjaan</Link>}
    >
      <div className="section-body ticker" aria-hidden="true">
        {[freeJobs.slice(0, 2), freeJobs.slice(2)].map((groups, i) => (
          <p key={i} className="ticker-row">
            {[...whitelistJobs.map((j) => j.name), ...groups.flatMap((g) => g.jobs)].map((name) => (
              <span key={name}>{name}</span>
            ))}
          </p>
        ))}
      </div>
    </Section>
  );
}
