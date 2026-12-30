import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { freeJobs, site, whitelistJobs } from "@/lib/site";

export const metadata: Metadata = {
  title: `Pekerjaan | ${site.name}`,
  description: "Daftar pekerjaan whitelist dan pekerjaan bebas di kota Humble Roleplay.",
};

export default function Jobs() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <h1>Pilih jalanmu</h1>
          <p>Mau berseragam, kerja harian, atau hidup di jalanan, semuanya bagian dari cerita kota.</p>
        </div>
      </section>

      <Section title="Whitelist" text="Butuh seleksi. Info pendaftaran diumumkan di Discord.">
        <ul className="wrap section-body roles">
          {whitelistJobs.map((job) => (
            <li key={job.name} className="reveal">
              <h3>{job.name}</h3>
              <p>{job.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Pekerjaan bebas" text="Tanpa whitelist. Cocok untuk warga baru yang mulai cari modal.">
        <div className="wrap section-body groups">
          {freeJobs.map(({ group, jobs }) => (
            <div key={group} className="reveal">
              <h3>{group}</h3>
              <ul>
                {jobs.map((job) => (
                  <li key={job}>{job}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Sisi gelap kota"
        text="Ada juga jalur badside lewat geng. Baca peraturannya dulu sebelum turun ke jalanan."
        action={<a className="btn" href={site.discord}>Join Discord</a>}
      />
    </>
  );
}
