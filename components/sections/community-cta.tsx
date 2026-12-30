import { ParticleWord } from "@/components/effects/particle-word";
import { Section } from "@/components/ui/section";
import { site } from "@/lib/site";

export function CommunityCta() {
  return (
    <Section
      before={<ParticleWord text="HUMBLE" />}
      title="Ambil tempatmu di kota"
      text="Pengumuman dan bantuan ada di Discord. Cuplikan dari kota ada di TikTok."
      action={
        <>
          <a className="btn" href={site.discord}>Join Discord</a>
          <a className="btn btn-ghost" href={site.tiktok}>Lihat TikTok</a>
        </>
      }
    />
  );
}
